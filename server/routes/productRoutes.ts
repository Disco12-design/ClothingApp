import express, { Router } from "express"
import { createProduct, getProducts,getProduct, updateProduct, deleteProduct } from "../controller/productController.js"
import upload from "../middleware/upload.js"
import { authorized, protect } from "../middleware/auth.js"


const ProductRouter = express.Router()

// Get all products
ProductRouter.get('/', getProducts)

//get single product
ProductRouter.get('/:id', getProduct)

// create product admin only
ProductRouter.post('/', protect, authorized('admin'), upload.array("images", 5), createProduct)

//update product admin only
ProductRouter.put('/:id', protect, authorized('admin'), upload.array("images", 5), updateProduct)

// delete product admin only
ProductRouter.delete('/:id', protect, authorized('admin'), deleteProduct)

export default ProductRouter