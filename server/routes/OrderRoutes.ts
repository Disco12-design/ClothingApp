
import express  from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import { createOrder, getAllOrders, getOrder, getOrders, updateOrder } from "../controller/OrderController.js";

const OrderRouter = express.Router()

//Get user orders
OrderRouter.get('/', protect, getOrders)

//Get all orders (Admin only). Keep this before /:id so "admin" isn't treated as an order id.
OrderRouter.get('/admin/all', adminOnly, getAllOrders)

//Get single orders
OrderRouter.get('/:id', protect, getOrder)

//Create  order from cart
OrderRouter.post('/', protect, createOrder)

//Update orders status (Admin only)
OrderRouter.put('/:id/status', adminOnly, updateOrder)

export default  OrderRouter
