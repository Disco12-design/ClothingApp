
import { Request, Response } from "express"
import mongoose from "mongoose"
import Product from "../models/Products.js"
import cloudinary from "../config/cloudinary.js"


// Get all products
// GET /api/products
export const getProducts = async (req: Request, res: Response) => {

    try {
        const { page = 1, limit = 10 } = req.query
        const pageNumber = Number(page)
        const limitNumber = Number(limit)
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || !Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 1000) {
            return res.status(400).json({ success: false, message: "Page must be positive and limit must be between 1 and 1000." })
        }
        const query: any = { isActive: true }

        const total = await Product.countDocuments(query)

        const products = await Product.find(query)
            .skip((pageNumber - 1) * limitNumber)
            .limit(limitNumber)

        res.json({
            success: true,
            data: products,
            pagination: {
                total,
                page: pageNumber,
                pages: Math.ceil(total / limitNumber)
            }
        })

    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}


// Get single product
// GET /api/products/:id
export const getProduct = async (req: Request, res: Response) => {

    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid product ID." })
        }
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.json({ success: true, data: product })

    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}


// Create product
// POST /api/products
export const createProduct = async (req: Request, res: Response) => {

    try {
        let images: string[] = []

        // Handle file uploads
        if (req.files && (req.files as Express.Multer.File[]).length > 0) {

            const uploadPromises = (req.files as Express.Multer.File[]).map((file: Express.Multer.File) => {
                return new Promise<string>((resolve, reject) => {

                    const uploadStream = cloudinary.uploader.upload_stream(
                        { folder: "ecom-app/products" },
                        (error, result) => {
                            if (error) reject(error)
                            else if (result) resolve(result.secure_url)
                            else reject(new Error("Image upload failed"))
                        }
                    )

                    uploadStream.end(file.buffer)
                })
            })

            images = await Promise.all(uploadPromises)
        }

        let sizes: any = req.body.sizes || []

        if (typeof sizes === "string") {
            try {
                sizes = JSON.parse(sizes)
            } catch (e) {
                sizes = sizes.split(",")
                    .map((s: string) => s.trim())
                    .filter((s: string) => s !== "")
            }
        }

        if (!Array.isArray(sizes)) sizes = [sizes]

        const productData = {
            ...req.body,
            images,
            sizes
        }

        if (images.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please upload at least one image"
            })
        }

        const product = await Product.create(productData)

        res.status(201).json({
            success: true,
            data: product
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


// Update product
// PUT /api/products/:id
export const updateProduct = async (req: Request, res: Response) => {

    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid product ID." })
        }
        let images: string[] = []

        // Handle existing images
        if (req.body.existingImages) {

            let existingImages = req.body.existingImages

            if (typeof existingImages === "string") {
                try {
                    existingImages = JSON.parse(existingImages)
                } catch (e) {
                    existingImages = [existingImages]
                }
            }

            if (!Array.isArray(existingImages)) {
                existingImages = [existingImages]
            }

            images = existingImages
        }

        // Handle new image uploads
        if (req.files && (req.files as Express.Multer.File[]).length > 0) {

            const uploadPromises = (req.files as Express.Multer.File[]).map((file: Express.Multer.File) => {
                return new Promise<string>((resolve, reject) => {

                    const uploadStream = cloudinary.uploader.upload_stream(
                        { folder: "ecom-app/products" },
                        (error, result) => {
                            if (error) reject(error)
                            else if (result) resolve(result.secure_url)
                            else reject(new Error("Image upload failed"))
                        }
                    )

                    uploadStream.end(file.buffer)
                })
            })

            const newImages = await Promise.all(uploadPromises)

            images = [...images, ...newImages]
        }

        const updates: any = { ...req.body }

        // Handle sizes
        if (req.body.sizes !== undefined) {

            let sizes = req.body.sizes

            if (typeof sizes === "string") {
                try {
                    sizes = JSON.parse(sizes)
                } catch (e) {
                    sizes = sizes.split(",")
                        .map((s: string) => s.trim())
                        .filter((s: string) => s !== "")
                }
            }

            if (!Array.isArray(sizes)) sizes = [sizes]

            updates.sizes = sizes
        }

        // Update images only when provided
        if (req.body.existingImages !== undefined || req.files) {
            updates.images = images
        }

        delete updates.existingImages

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        )

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.json({
            success: true,
            data: product
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


// Delete product
// DELETE /api/products/:id
export const deleteProduct = async (req: Request, res: Response) => {

    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid product ID." })
        }
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        await Product.findByIdAndDelete(req.params.id)

        const publicIds = product.images
            .map((imageUrl) => imageUrl.match(/\/v\d+\/(.+)\.[a-z]+$/i)?.[1])
            .filter((publicId): publicId is string => Boolean(publicId))

        const cleanupResults = await Promise.allSettled(
            publicIds.map((publicId) => cloudinary.uploader.destroy(publicId)),
        )
        cleanupResults.forEach((result) => {
            if (result.status === "rejected") {
                console.warn("Could not remove a deleted product image from Cloudinary:", result.reason)
            }
        })

        return res.json({ success: true, message: "Product deleted" })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
