
import { Request, Response } from "express"
import mongoose from "mongoose"
import Order from "../models/Order.js"
import Cart from "../models/Cart.js"
import Product from "../models/Products.js"

//Get  user orders
//GET  /api/orders
export  const getOrders = async (req:Request, res:Response) => {
    try {

        const query = {user: req.user._id}
        const orders = await Order.find(query).populate("items.product", "name images").
        sort("-createdAt")

        res.json({
            success:true,
            data:orders
        })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

//Get single order
//GET  /api/orders/:id
export  const getOrder = async (req:Request, res:Response) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid order ID." })
        }
        const order = await Order.findById(req.params.id).populate('items.product', 'name images')

        if(!order){
            return res.status(404).json({success:false, message:'Order not found'})
        }

        if(order.user.toString() !== req.user._id.toString() && req.user.role !== "admin"){
            return res.status(403).json({ success: false, message:"Not authorized"})
        }

        res.json({success:true, data:order})
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

//Create order from cart
// POST /api/orders
export  const createOrder = async (req:Request, res:Response) => {
    const body = req.body ?? {}
    const shippingAddress = body.shippingAddress
    const addressFields = ["street", "city", "province", "zipCode", "country"] as const
    if (!shippingAddress || addressFields.some((field) => typeof shippingAddress[field] !== "string" || !shippingAddress[field].trim())) {
        return res.status(400).json({ success: false, message: "A complete shipping address is required." })
    }

    const paymentMethod = body.paymentMethod || "cash"
    if (!["cash", "Paystack"].includes(paymentMethod)) {
        return res.status(400).json({ success: false, message: "Unsupported payment method." })
    }

    class OrderRequestError extends Error {
        constructor(message: string, public statusCode = 400) { super(message) }
    }

    const session = await mongoose.startSession()
    let createdOrder: any = null
    try {
        await session.withTransaction(async () => {
            const cart = await Cart.findOne({ user: req.user._id })
                .populate("items.product")
                .session(session)

            if (!cart || cart.items.length === 0) throw new OrderRequestError("Cart is empty.")

            const orderItems = []
            for (const item of cart.items) {
                const product = item.product as any
                if (!product) throw new OrderRequestError("A product in the cart no longer exists.")
                const stockUpdate = await Product.updateOne(
                    { _id: product._id, stock: { $gte: item.quantity } },
                    { $inc: { stock: -item.quantity } },
                    { session },
                )
                if (stockUpdate.matchedCount !== 1) {
                    throw new OrderRequestError(`Insufficient stock for ${product.name}.`)
                }
                orderItems.push({
                    product: product._id,
                    name: product.name,
                    quantity: item.quantity,
                    price: item.price,
                    size: item.size,
                })
            }

            const subtotal = cart.totalAmount
            const shippingCost = 35
            const tax = 0
            const [order] = await Order.create([{
                user: req.user._id,
                items: orderItems,
                shippingAddress: {
                    street: shippingAddress.street.trim(),
                    city: shippingAddress.city.trim(),
                    province: shippingAddress.province.trim(),
                    zipCode: shippingAddress.zipCode.trim(),
                    country: shippingAddress.country.trim(),
                },
                paymentMethod,
                paymentStatus: "pending",
                subtotal,
                shippingCost,
                tax,
                totalAmount: subtotal + shippingCost + tax,
                notes: body.notes,
                paymentIntentId: body.paymentIntentId,
                orderNumber: "ORD-" + Date.now(),
            }], { session })
            createdOrder = order

            if (paymentMethod !== "Paystack") {
                cart.items = []
                cart.totalAmount = 0
                await cart.save({ session })
            }
        })

        return res.status(201).json({ success: true, data: createdOrder })
    } catch (error: any) {
        const statusCode = error instanceof OrderRequestError ? error.statusCode : 500
        return res.status(statusCode).json({ success: false, message: error.message || "Could not create order." })
    } finally {
        await session.endSession()
    }
}

//Update order status
//POST /api/orders
export const updateOrder = async (req: Request, res: Response) => {
    try {

        const {orderStatus, paymentStatus} = req.body
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid order ID." })
        }
        const orderStatuses = ["placed", "processing", "shipped", "delivered", "cancelled"]
        const paymentStatuses = ["pending", "paid", "failed", "refunded"]
        if (orderStatus === undefined && paymentStatus === undefined) {
            return res.status(400).json({ success: false, message: "Provide an order or payment status." })
        }
        if (orderStatus !== undefined && !orderStatuses.includes(orderStatus)) {
            return res.status(400).json({ success: false, message: "Invalid order status." })
        }
        if (paymentStatus !== undefined && !paymentStatuses.includes(paymentStatus)) {
            return res.status(400).json({ success: false, message: "Invalid payment status." })
        }
        const order = await Order.findById(req.params.id)

        if(!order){
            return res.status(404).json({success:false, message:"Order not found"})
        }

        if(orderStatus) order.orderStatus = orderStatus
        if(paymentStatus) order.paymentStatus = paymentStatus
        if(orderStatus === "delivered") {
            order.deliveredAt = new Date()
            if (order.paymentMethod === "cash") order.paymentStatus = "paid"
        }

        await order.save()
        res.json({success:true, data: order})
        
    } catch (error:any) {
        res.status(500).json({ success: false, message: error.message })
        
    }
}

//Get all orders
// GET /api/orders/admin/all
export  const getAllOrders = async (req:Request, res:Response) => {
    try {

        const {page = 1, limit = 20, status } = req.query
        const pageNumber = Number(page)
        const limitNumber = Number(limit)
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || !Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 1000) {
            return res.status(400).json({ success: false, message: "Page must be positive and limit must be between 1 and 1000." })
        }
        const validStatuses = ["placed", "processing", "shipped", "delivered", "cancelled"]
        if (status !== undefined && (typeof status !== "string" || !validStatuses.includes(status))) {
            return res.status(400).json({ success: false, message: "Invalid order status filter." })
        }
        const query : any = {}
        if(status) query.orderStatus = status
        const total = await Order.countDocuments(query)

        const orders = await Order.find(query).populate("user", "name email").populate("items.product", "name").
        sort("-createdAt").
        skip((pageNumber-1) * limitNumber).
        limit(limitNumber)

        res.json({
            success:true,
            data:orders,
            pagination: {total, page: pageNumber, pages: Math.ceil(total / limitNumber)}
        })
        
   
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}
