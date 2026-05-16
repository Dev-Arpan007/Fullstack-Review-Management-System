import React from 'react'

const AnalyticsCard = ({title, value}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 text-center border border-gray-100">

      <h3 className="text-gray-500 text-sm uppercase tracking-wide">
        {title}
      </h3>

      <p className="text-2xl font-bold text-purple-600 mt-2">
        {value}
      </p>
    </div>
  )
}

export default AnalyticsCard
