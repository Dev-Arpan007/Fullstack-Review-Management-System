import 'dotenv/config';

import connectDB from "../config/db.js";

import Platform from "../models/platform.model.js";
import { platforms } from "./platforms.seed.js";

export default async function seedPlatforms() {
    for (const platform of platforms) {
        await Platform.updateOne(
            { name: platform.name },
            { $set: platform },
            { upsert: true }
        );
    }

    console.log("Platforms seeded");
}