
import "dotenv/config";
import express, { Request, Response } from 'express';
import cors from "cors";
import connectDB from "./config/db.js"
import {clerkMiddleware} from '@clerk/express'
import { clerkWebhook } from "./controller/webhooks.js";
import ProductRouter from "./routes/productRoutes.js";
import CartRouter from "./routes/cartRoutes.js";
import OrderRouter from "./routes/OrderRoutes.js";
import AddressRouter from "./routes/addressRoutes.js";
import AdminRouter from "./routes/adminRoutes.js";
import { developmentAdminConfig } from "./config/developmentAdmin.js";
// import makeAdmin from "./scripts/makeAdmin.js";

const app = express();

// Middleware
app.use(cors())
app.post('/api/clerk', express.raw({type:"application/json"}), clerkWebhook)
app.use(express.json());
// API testing uses the development admin token and does not need Clerk keys.
if (!developmentAdminConfig) app.use(clerkMiddleware())

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be a valid TCP port.");

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.use("/api/products", ProductRouter)
app.use("/api/cart", CartRouter)
app.use("/api/orders", OrderRouter)
app.use("/api/addresses", AddressRouter)
app.use("/api/admin", AdminRouter)

// await makeAdmin()

async function startServer() {
    await connectDB();

    if (developmentAdminConfig) console.warn("Development admin mode is enabled. Use test data and a trusted network.");
    const onListening = () => {
        console.log(`Server is running at http://localhost:${port}`);
    };
    if (developmentAdminConfig) app.listen(port, developmentAdminConfig.host, onListening);
    else app.listen(port, onListening);
}

startServer().catch((error: unknown) => {
    console.error("Could not connect to MongoDB:", error);
    process.exit(1);
});
