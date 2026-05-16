import fetchAmazonReviews from "./fetchers/amazon.fetcher.js";
import fetchFlipkartReviews from "./fetchers/flipkart.fetcher.js";
import fetchShopifyReviews from "./fetchers/shopify.fetcher.js";
import normalizeAmazon from "./normalizers/amazon.normalizer.js";
import normalizeFlipkart from "./normalizers/flipkart.normalizer.js";
import normalizeShopify from "./normalizers/shopify.normalizer.js";
import Review from "../models/review.model.js"


export default async function ingestAllReviews() {
    try {
        // Fetch
        const amazonData = await fetchAmazonReviews();
        const flipkartData = await fetchFlipkartReviews();
        const shopifyData = await fetchShopifyReviews();

        // Normalize
        const normalizedAmazon = amazonData.map(normalizeAmazon);
        const normalizedFlipkart = flipkartData.map(normalizeFlipkart);
        const normalizedShopify = shopifyData.map(normalizeShopify);

        // Merge
        const allReviews = [
            ...normalizedAmazon,
            ...normalizedFlipkart,
            ...normalizedShopify
        ];

        await Review.deleteMany();
        await Review.insertMany(allReviews);

        return allReviews;

    } catch (error) {
        console.error("Error in ingestion:", error);
        return [];
    }
}


