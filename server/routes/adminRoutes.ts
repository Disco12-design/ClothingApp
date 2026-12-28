import express from "express";
import { authorized, protect } from "../middleware/auth.js";
import { getDashboardStats } from "../controller/adminController.js";

const AdminRouter = express.Router();

// Get dashboard stats (Admin only)
AdminRouter.get("/stats", protect, authorized("admin"), getDashboardStats);

export default AdminRouter;
