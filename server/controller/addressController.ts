
import Address from "../models/Address.js";
import mongoose from "mongoose";
import { Response, Request } from "express";


//Get user address
//GET /api/address
export  const getAddresses = async (req:Request, res:Response) => {
    try {

        const address = await Address.find({user: req.user._id}).
        sort({isDefault: -1,})
        res.json({success:true, data:address})
   
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

//Add new address
//POST /api/address
export  const addAddresses = async (req:Request, res:Response) => {
    try {

       const {type, street, city, province, zipCode, country, isDefault} = req.body
       const requiredFields = { type, street, city, province, zipCode, country }
       const missingFields = Object.entries(requiredFields)
        .filter(([, value]) => typeof value !== "string" || !value.trim())
        .map(([field]) => field)

       if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Missing required address fields: ${missingFields.join(", ")}`
        })
       }

       if(isDefault){
        await Address.updateMany({user: req.user._id}, {isDefault:false})
       }

       const newAddress = await Address.create({user: req.user._id, type, street, city, province,
        zipCode, country, isDefault: isDefault || false
       })

       res.status(201).json({success: true, data: newAddress})
   
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

//Add new address
//PUT /api/address/:id
export  const updateAddresses = async (req:Request, res:Response) => {
    try {

       if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ success: false, message: "Invalid address ID." })
       }

       const {type, street, city, province, zipCode, country, isDefault} = req.body

       let addressItem = await Address.findById(req.params.id)

       if(!addressItem){
        return res.status(404).json({success:false, message:"Address not found"})
       }

       //Ensure  user owns address
       if(addressItem.user.toString() !== req.user._id.toString()){
        return res.status(404).json({success:false, message:"Address not found"})
       }

       if(isDefault){
        await Address.updateMany({user: req.user._id}, {isDefault:false})
       }

       addressItem = await Address.findByIdAndUpdate(req.params.id, {type, street, city, province,
        zipCode, country, isDefault: isDefault || false
       }, { new: true, runValidators: true })

       res.json({success: true, data: addressItem})
   
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

//Delete address
//DELETE /api/address/:id
export const deleteAddress = async (req: Request, res: Response) => {
    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: "Invalid address ID." })
        }

        const addressItem = await Address.findById(req.params.id)

        if (!addressItem) {
            return res.status(404).json({ success: false, message: "Address not found" })
        }

        //Ensure user owns address
        if (addressItem.user.toString() !== req.user._id.toString()) {
            return res.status(404).json({ success: false, message: "Address not found" })
        }

        await Address.findByIdAndDelete(req.params.id)

        res.json({ success: true, message: "Address deleted" })

    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}


