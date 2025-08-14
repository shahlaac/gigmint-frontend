import React from 'react'
import ClientHeader from '../Components/ClientHeader'

function ViewFreelancerReviews() {
  return (
    <div>
        <ClientHeader/>
        <div className="p-6">
  <h2 className="text-2xl text-teal-700 font-bold mb-4">All Reviews</h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold text-teal-700">John Doe</h3>
      <p className="mt-2 text-gray-700">
        Excellent communication and high-quality work. Delivered before deadline.
      </p>
      <p className="text-sm text-teal-500 mt-1">⭐ 5.0 / 5</p>
    </div>

    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold text-teal-700">Alice Smith</h3>
      <p className="mt-2 text-gray-700">
        Super responsive and very creative with UI design. Highly recommended!
      </p>
      <p className="text-sm text-teal-500 mt-1">⭐ 4.7 / 5</p>
    </div>

    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold text-teal-700">Mark Lee</h3>
      <p className="mt-2 text-gray-700">
        Very satisfied with the outcome. Great problem-solving and clean code.
      </p>
      <p className="text-sm text-teal-500 mt-1">⭐ 4.9 / 5</p>
    </div>
  </div>
</div>
      
    </div>
  )
}

export default ViewFreelancerReviews
