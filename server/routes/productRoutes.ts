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
ProductRouter.post('/', upload.array("images", 5), protect, authorized('admin'), createProduct)

//update product admin only
ProductRouter.put('/:id', upload.array("images", 5), protect, authorized('admin'), updateProduct)

// delete product admin only
ProductRouter.delete('/:id', protect, authorized('admin'), deleteProduct)

export default ProductRouter