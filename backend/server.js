// import 'dotenv/config';
// import connectDB from "./config/db.js";
// import ingestAllReviews from "./ingestion/ingestService.js";
// import Review from "./models/review.model.js";

// await connectDB();

// const data = await ingestAllReviews();

// // ⚠️ This will fail now because product_id is not ObjectId yet
// console.log(data);

import 'dotenv/config';
import app from "./app.js";
import connectDB from "./config/db.js";
import { loadProductMapping } from "./utils/productMapper.util.js";
import { loadPlatformMapping } from "./utils/platformMapper.util.js";
import ingestAllReviews from "./ingestion/ingestService.js";
// import startIngestionScheduler from "./ingestion/scheduler.js";
import startIngestionScheduler from './ingestion/schedular.js';
import seedProducts from "./seed/seedProducts.js";
import seedPlatforms from "./seed/seedPlatforms.js";





await connectDB();



await seedProducts();
await seedPlatforms();




await loadProductMapping();
await loadPlatformMapping();

await ingestAllReviews();

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT} `);
});