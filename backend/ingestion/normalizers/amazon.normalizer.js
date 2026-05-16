// ingestion/normalizers/amazonNormalizer.js

import { getProductObjectId } from "../../utils/productMapper.util.js";
import { getPlatformObjectId } from "../../utils/platformMapper.util.js";

export default function normalizeAmazon(review) {
    // console.log("---Amazon---");
    const platformId = getPlatformObjectId("amazon");
    // console.log("Platform ID:", platformId);
    const productId = getProductObjectId(review.id);
    // console.log("Product ID:", productId);
    if (!productId || !platformId) {
        console.warn("Mapping failed:", review);
        return null;
    }
    return {
        product_id: getProductObjectId(review.id),
        platform_id: platformId,
        review_text: review.review,
        rating: review.stars,
        review_date: new Date(review.date),
        reviewer: review.reviewer || "Anonymous"
    };
}