// import Review from "../models/review.model.js";
import Review  from "../models/review.model.js";


export async function getAllReviews(req, res) {
    try {
        const { product_id, platform_id, minRating, maxRating } = req.query;

        let filter = {};

        if (product_id) filter.product_id = product_id;
        if (platform_id) filter.platform_id = platform_id;

        if (minRating || maxRating) {
            filter.rating = {};
            if (minRating) filter.rating.$gte = Number(minRating);
            if (maxRating) filter.rating.$lte = Number(maxRating);
        }

        const reviews = await Review.find(filter)
            .populate("product_id", "name")
            .populate("platform_id", "name")
            .sort({ review_date: -1 });

        const formatted = reviews.map(r => ({
            product: r.product_id.name,
            platform: r.platform_id.name,
            rating: r.rating,
            review: r.review_text,
            reviewer: r.reviewer,
            date: r.review_date
        }));

        res.json({
            totalReviews: formatted.length,
            reviews: formatted
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}