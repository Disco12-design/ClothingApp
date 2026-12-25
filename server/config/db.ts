import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    mongoose.connection.on("connected", () => {
        console.log("MongoDB connected");
    });

    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("MONGODB_URI is missing. Add it to server/.env.");
    }

    await mongoose.connect(mongoUri);
};

export default connectDB;
