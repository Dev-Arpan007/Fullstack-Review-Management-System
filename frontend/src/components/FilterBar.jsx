import React from 'react'
import { useState } from 'react'
const FilterBar = ({onfilter}) => {
    const [minRating, setMinRating] = useState("");

    const handleApply = () => {
        onFilter({ minRating });
    };
    return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex gap-4 items-center mb-6">

      <input
        type="number"
        placeholder="Min Rating"
        className="border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none p-2 rounded w-40"
      />

      <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition">
        Apply Filters
      </button>

    </div>
  )
}

export default FilterBar
