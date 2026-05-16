// models/Review.js

import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        product_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        platform_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Platform",
            required: true
        },
        review_text: {
            type: String,
            required: true
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5
        },
        review_date: {
            type: Date,
            required: true
        },
        reviewer: {
            type: String,
            default: "Anonymous"
        },

        // 🔥 Future ML support
        sentiment_score: {
            type: Number, // range: -1 to 1
            default: null
        }
    },
    { timestamps: true }
);

// 🔍 Index for faster queries
reviewSchema.index({ product_id: 1 });
reviewSchema.index({ platform_id: 1 });
reviewSchema.index({ review_date: -1 });

const Review = mongoose.model("Review", reviewSchema);

export default Review;
