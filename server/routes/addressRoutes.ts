import express from "express";
import { protect } from "../middleware/auth.js";
import {getAddresses,addAddresses,updateAddresses,deleteAddress,} from "../controller/addressController.js";

const AddressRouter = express.Router();

// Get user addresses
AddressRouter.get("/", protect, getAddresses);

// Add new address
AddressRouter.post("/", protect, addAddresses);

// Update address
AddressRouter.put("/:id", protect, updateAddresses);

// Delete address
AddressRouter.delete("/:id", protect, deleteAddress);

export default AddressRouter;
