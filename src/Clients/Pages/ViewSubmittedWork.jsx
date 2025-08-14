import React from 'react'

function ViewSubmittedWork() {
  return (
    <div>
        <div className="p-6">
  <h2 className="text-2xl font-bold text-teal-700 mb-4">Submitted Works</h2>

  <div className="grid gap-4">
    <div className="bg-white rounded-xl shadow-md p-4 border border-teal-200">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg text-teal-800">Freelancer Name</h3>
          <p className="text-sm text-gray-600">Submitted on: Aug 2, 2025</p>
        </div>
        <a
          href="/src/assets/shahlaAC task 2 & 3 (13-5-25).pdf"
          target="_blank"
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700"
        >
          View File
        </a>
      </div>
      <p className="mt-2 text-gray-700">Comments: Completed all requested changes as discussed.</p>
    </div>
  </div>
</div>

      
    </div>
  )
}

export default ViewSubmittedWork
