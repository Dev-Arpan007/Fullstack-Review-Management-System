// models/ProductPlatform.js

import mongoose from "mongoose";

const productPlatformSchema = new mongoose.Schema(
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
        }
    },
    { timestamps: true }
);

// Prevent duplicate mappings
productPlatformSchema.index({ product_id: 1, platform_id: 1 }, { unique: true });

const ProductPlatform = mongoose.model("ProductPlatform", productPlatformSchema);
export default ProductPlatform;
