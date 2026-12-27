
import express, { Router } from "express"
import { addToCart, clearCart, getCart, removeCart, updateToCart } from "../controller/cartController.js"
import {protect} from "../middleware/auth.js"

const CartRouter = express.Router()

//Get user cart
CartRouter.get('/', protect, getCart)

// Add item to cart
CartRouter.post('/add', protect, addToCart)

//Update cart item quantity
CartRouter.put('/item/:productId', protect, updateToCart)

//Remove item from cart
CartRouter.delete('/item/:productId', protect, removeCart)

//clear cart
CartRouter.delete('/', protect, clearCart)

export default CartRouter

