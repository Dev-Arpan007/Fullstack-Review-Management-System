// models/AggregatedMetrics.js

import mongoose from "mongoose";

const aggregatedMetricsSchema = new mongoose.Schema({
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    avg_rating: Number,
    total_reviews: Number,
    positive_count: Number,
    negative_count: Number
});

export const AggregatedMetrics = mongoose.model("AggregatedMetrics", aggregatedMetricsSchema);

