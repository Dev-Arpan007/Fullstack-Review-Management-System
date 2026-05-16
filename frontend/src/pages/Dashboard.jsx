import React, { useEffect, useState } from "react";
import { fetchProductAnalytics } from "../api/api.js";
import AnalyticsCard from "../components/AnalyticsCard.jsx";
import ProductDropdown from "../components/ProductDropdown";

const Dashboard = () => {
    const [data, setData] = useState(null);

    const handleProductSelect = async (id) => {
    if (!id) return;

    const res = await fetchProductAnalytics(id);
    setData(res.data);
  };


   
  return (
   <div className="p-6 max-w-6xl mx-auto">
      
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <ProductDropdown onSelect={handleProductSelect} />

      {!data ? (
        <p className="text-gray-500">Select a product to view analytics</p>
      ) : (
        <div className="grid grid-cols-3 gap-4 mt-4">
          <AnalyticsCard title="Product" value={data.product} />
          <AnalyticsCard title="Avg Rating" value={data.avgRating.toFixed(2)} />
          <AnalyticsCard title="Total Reviews" value={data.totalReviews} />
        </div>
      )}
    </div>
  )
}

export default Dashboard
