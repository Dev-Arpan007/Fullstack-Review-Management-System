// ingestion/normalizers/shopifyNormalizer.js

import { getProductObjectId } from "../../utils/productMapper.util.js";
import { getPlatformObjectId } from "../../utils/platformMapper.util.js";


export default function normalizeShopify(review) {
    //console.log("---Shopify---");
    const platformId = getPlatformObjectId("shopify");
    // console.log("Platform ID:", platformId);
    const productId = getProductObjectId(review.pid);
    // console.log("Product ID:", productId);
    if (!productId || !platformId) {
        console.warn("Mapping failed:", review);
        return null;
    }
    return {
        product_id: getProductObjectId(review.pid),
        platform_id: getPlatformObjectId("shopify"),
        review_text: review.comment,
        rating: review.score,
        review_date: new Date(review.created_at),
        reviewer: review.customer?.name || "Anonymous"
    };
}