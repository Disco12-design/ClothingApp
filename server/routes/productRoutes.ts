import express from "express"
import { getProducts } from "../controller/productController.js"


const ProductRouter = express.Router()

// Get all products
ProductRouter.get('/', getProducts)