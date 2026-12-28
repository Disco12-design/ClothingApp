
import express  from "express";
import { authorized, protect } from "../middleware/auth.js";
import { createOrder, getAllOrders, getOrder, getOrders, updateOrder } from "../controller/OrderController.js";

const OrderRouter = express.Router()

//Get user orders
OrderRouter.get('/', protect, getOrders)

//Get single orders
OrderRouter.get('/:id', protect, getOrder)

//Create  order from cart
OrderRouter.post('/', protect, createOrder)

//Update orders status (Admin only)
OrderRouter.put('/:id/status', protect, authorized("admin"), updateOrder)

//Get all orders (Admin only)
OrderRouter.get('/admin/all', protect, authorized("admin"), getAllOrders)

export default  OrderRouter
