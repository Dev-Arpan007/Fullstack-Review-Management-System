// ingestion/scheduler.js

import ingestAllReviews from "./ingestService.js";

export default function startIngestionScheduler() {
    setInterval(async () => {
        console.log("Running ingestion...");

        const reviews = await ingestAllReviews();

        console.log("Total Reviews:", reviews.length);
        console.log(reviews);

        // Later:
        // await Review.insertMany(reviews);

    }, 10000);
}