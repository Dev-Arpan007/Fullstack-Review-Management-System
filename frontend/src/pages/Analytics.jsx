import React, { useEffect, useState } from "react";
import { fetchPlatformAnalytics } from "../api/api";
import ProductDropdown from "../components/ProductDropdown";


const Analytics = () => {
    const [data, setData] = useState([]);

    const handleProductSelect = async (id) => {
    if (!id) return;

    const res = await fetchPlatformAnalytics(id);
    setData(res.data.platforms);
  };
  return (
     <div className="p-6 max-w-6xl mx-auto">
      
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>

      <ProductDropdown onSelect={handleProductSelect} />

      {data.map((p, i) => (
        <div key={i} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{p.platform}</h3>
          <p>Avg Rating: {p.avgRating.toFixed(2)}</p>
          <p>Total Reviews: {p.totalReviews}</p>
        </div>
      ))}
    </div>
  )
}

export default Analytics
