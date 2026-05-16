

import fs from "fs/promises";
import path from "path";

const filePath = path.resolve("data/shopify.data.json");

export default async function fetchShopifyReviews() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}