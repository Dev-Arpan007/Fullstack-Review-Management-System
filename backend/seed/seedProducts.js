import 'dotenv/config';

import connectDB from "../config/db.js";
import Product from "../models/product.model.js";
import { products } from "./products.seed.js";

// await connectDB();

// async function seedProducts() {
//     await Product.deleteMany();

//     const inserted = await Product.insertMany(products);

//     console.log("Seeded Products:", inserted);

//     process.exit();
// }

// seedProducts();


export default async function seedProducts() {
    for (const product of products) {
        await Product.updateOne(
            { external_id: product.external_id },
            { $set: product },
            { upsert: true }
        );
    }

    console.log("Products seeded");
}