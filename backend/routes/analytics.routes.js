import express from "express";
import {
    getProductAnalytics,
    getRatingDistribution,
    getPlatformComparison
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/product/:product_id", getProductAnalytics);
router.get("/distribution/:product_id", getRatingDistribution);
router.get("/platform/:product_id", getPlatformComparison);

export default router;