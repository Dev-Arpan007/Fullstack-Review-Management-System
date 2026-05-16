import React from 'react'

const ReviewCard = ({review}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 mb-4 border border-gray-100">

      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">{review.product}</h3>
        <span className="text-sm text-gray-400">{review.platform}</span>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-yellow-500 font-medium">
          ⭐ {review.rating}
        </span>
      </div>

      <p className="text-gray-600 leading-relaxed">
        {review.review}
      </p>

      <div className="text-sm text-gray-400 mt-3">
        {review.reviewer} •{" "}
        {new Date(review.date).toLocaleDateString()}
      </div>
    </div>
  )
}

export default ReviewCard
