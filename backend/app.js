// import 'dotenv/config';
// import connectDB from "./config/db.js";
// import { loadProductMapping } from "./utils/productMapper.js";
// import { loadPlatformMapping } from "./utils/platformMapper.js";
// import startIngestionScheduler from "./ingestion/scheduler.js";

// await connectDB();

// await loadProductMapping();
// await loadPlatformMapping();

// startIngestionScheduler();



import express from "express";
import reviewRoutes from "./routes/review.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import productRoutes from "./routes/product.routes.js"
import cors from "cors";
const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,  // only origin Ip address(of frontend) can talk to backend
    credentials: true
}))

app.use(express.json());

app.use("/reviews", reviewRoutes);

app.use("/analytics", analyticsRoutes);
app.use("/products", productRoutes);

export default app;