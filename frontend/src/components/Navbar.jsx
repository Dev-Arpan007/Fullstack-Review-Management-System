import React from 'react'
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
   <div className="bg-white shadow-md sticky top-0 z-10 ">
      <div className="container-custom flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-purple-600">
          Review Dashboard
        </h1>

        <div className="flex gap-6 text-gray-600 font-medium">
          <Link to="/" className="hover:text-purple-600 transition">
            Dashboard
          </Link>
          <Link to="/reviews" className="hover:text-purple-600 transition">
            Reviews
          </Link>
          <Link to="/analytics" className="hover:text-purple-600 transition">
            Analytics
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
