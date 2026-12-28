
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
// import makeAdmin from "./scripts/makeAdmin.js";

const app = express();

// Middleware
app.use(cors())
app.post('/api/clerk', express.raw({type:"application/json"}), clerkWebhook)
app.use(express.json());
app.use(clerkMiddleware())

const port = process.env.PORT || 3000;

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

    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
}

startServer().catch((error: unknown) => {
    console.error("Could not connect to MongoDB:", error);
    process.exit(1);
});
