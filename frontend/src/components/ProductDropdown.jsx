
import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/api";

const ProductDropdown = ({onSelect}) => {
    const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    fetchProducts().then((res) => {
      setProducts(res.data);
    });
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;

    console.log("SELECTED PRODUCT ID:", value);
    setSelected(value);
    onSelect(value); 
  };
  return (
    <div className="mb-5">
      <select
        value={selected}
        onChange={handleChange}
        className="border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none p-2 rounded-lg w-full"
      >
        <option value="">Select Product</option>

        {products.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default ProductDropdown
