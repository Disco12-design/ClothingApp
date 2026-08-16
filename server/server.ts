
import "dotenv/config";
import express, { Request, Response } from 'express';
import cors from "cors";
import mongoose from "mongoose";

const app = express();

// Middleware
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    throw new Error("MONGODB_URI is missing. Add it to server/.env.");
}

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

async function startServer() {
    await mongoose.connect(mongoUri!);
    console.log("Connected to MongoDB");

    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
}

startServer().catch((error: unknown) => {
    console.error("Could not connect to MongoDB:", error);
    process.exit(1);
});
