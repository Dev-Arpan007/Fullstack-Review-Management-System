import React, { useEffect, useState } from "react";
import { fetchReviews } from "../api/api.js";
import ReviewCard from "../components/ReviewCard.jsx";
import FilterBar from "../components/FilterBar.jsx";
import axios from "axios";

const Reviews = () => {
     const [reviews, setReviews] = useState([]);

  const loadReviews = async (filters = {}) => {
    const res = await fetchReviews(filters);
    setReviews(res.data.reviews);
    };

    useEffect(() => {
        loadReviews();
    }, []);
  return (
    <div className="container-custom py-6 p-4">
      <FilterBar onFilter={loadReviews} />

      {reviews.map((r, i) => (
        <ReviewCard key={i} review={r} />
      ))}
    </div>
  )
}

export default Reviews
