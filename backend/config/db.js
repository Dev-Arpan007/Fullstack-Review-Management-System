import 'dotenv/config';

import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";


export default async function connectDB() {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("DB Connection Error:", error);
        process.exit(1);
    }
}