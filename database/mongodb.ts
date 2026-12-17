import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

export async function connectToMongo() {
    try {
        await mongoose.connect(MONGODB_URI!);
    } catch (error) {
        console.error(error);
        throw error;
    }
}