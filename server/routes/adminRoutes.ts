import express from "express";
import { adminOnly } from "../middleware/auth.js";
import { getDashboardStats } from "../controller/adminController.js";

const AdminRouter = express.Router();

// Get dashboard stats (Admin only)
AdminRouter.get("/stats", adminOnly, getDashboardStats);

export default AdminRouter;
