import Product from "../models/product.model.js";

let productMap = {};

// Load mapping from DB
export async function loadProductMapping() {
    const products = await Product.find();

    productMap = {};

    products.forEach((product) => {
        productMap[product.external_id] = product._id;
    });

    console.log("Product Mapping Loaded");
    // console.log("Product Map:", productMap);
}

// Get MongoDB ID
export function getProductObjectId(externalId) {
    return productMap[externalId];
}