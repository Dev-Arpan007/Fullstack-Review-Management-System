// ingestion/normalizers/flipkartNormalizer.js

import { getProductObjectId } from "../../utils/productMapper.util.js";
import { getPlatformObjectId } from "../../utils/platformMapper.util.js";


function parseFlipkartDate(dateStr) {
    const [day, month, year] = dateStr.split("-");
    return new Date(`${year}-${month}-${day}`);
}

export default function normalizeFlipkart(review) {

    // console.log("---Flipkart---");
    const platformId = getPlatformObjectId("flipkart");
    // console.log("Platform ID:", platformId);
    const productId = getProductObjectId(review.productId);
    // console.log("Product ID:", productId);
    if (!productId || !platformId) {
        console.warn("Mapping failed:", review);
        return null;
    }

    return {
        product_id: getProductObjectId(review.productId),
        platform_id: getPlatformObjectId("flipkart"),
        review_text: review.reviewText,
        rating: review.rating,
        review_date: parseFlipkartDate(review.reviewDate),
        reviewer: review.user || "Anonymous"
    };
}