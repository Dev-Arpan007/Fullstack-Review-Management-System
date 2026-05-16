import Review  from "../models/review.model.js";
import mongoose from "mongoose";
import Product from "../models/product.model.js"
import Platform from "../models/platform.model.js"
export async function getProductAnalytics(req, res) {
    try {
        const { product_id } = req.params;

        const product = await Product.findById(product_id);

        const result = await Review.aggregate([
            { $match: { product_id: new mongoose.Types.ObjectId(product_id) } },
            {
                $group: {
                    _id: "$product_id",
                    avgRating: { $avg: "$rating" },
                    totalReviews: { $sum: 1 }
                }
            }
        ]);

        res.json({
            product: product.name,
            avgRating: result[0]?.avgRating || 0,
            totalReviews: result[0]?.totalReviews || 0
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


export async function getRatingDistribution(req, res) {
    try {
        const { product_id } = req.params;

        const product = await Product.findById(product_id);

        const result = await Review.aggregate([
            { $match: { product_id: new mongoose.Types.ObjectId(product_id) } },
            {
                $group: {
                    _id: "$rating",
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: -1 } }
        ]);

        const formatted = result.map(r => ({
            rating: r._id,
            count: r.count
        }));

        res.json({
            product: product.name,
            distribution: formatted
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}




export async function getPlatformComparison(req, res) {
    try {
        const { product_id } = req.params;

        const product = await Product.findById(product_id);

        const result = await Review.aggregate([
            { $match: { product_id: new mongoose.Types.ObjectId(product_id) } },
            {
                $group: {
                    _id: "$platform_id",
                    avgRating: { $avg: "$rating" },
                    totalReviews: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "platforms",
                    localField: "_id",
                    foreignField: "_id",
                    as: "platform"
                }
            },
            { $unwind: "$platform" }
        ]);

        const formatted = result.map(r => ({
            platform: r.platform.name,
            avgRating: r.avgRating,
            totalReviews: r.totalReviews
        }));

        res.json({
            product: product.name,
            platforms: formatted
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}