import mongoose from "mongoose";
import { serverConfig } from ".";

export async function connectDB() {
    try {
        if (!serverConfig.MONGO_URI) {
            throw new Error("MONGO_URI is not defined in serverConfig");
        }
        await mongoose.connect(serverConfig.MONGO_URI);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.log("Error connecting to DB:", error);
    }
}