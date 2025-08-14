import { Button, Card } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom';



function FreelancerJobCard( {jobs}) {
  
  return (
    <div>
      {jobs.map((job) => (
             <div>
               
             <Card href="#" className="mx-15 !bg-teal-700/10 border-none shadow-lg my-10 relative">
           <h5 className="text-2xl font-bold tracking-tight text-teal-700">
             Job Tiltle
           </h5>
           <p className="font-normal ">
             description : 
             Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
           </p>
           <div className='flex gap-5 text-gray-600'>
             <p className="font-normal ">
             Bid : 5000 /-
           </p>
            <p className="font-normal ">
             Posted by : Jhon Doe 
           </p>
     
            <p className="font-normal ">
             Duration : 5 days
           </p>
           <p className="font-normal ">
             Bids recieved : 20
           </p>
           </div>
           <div className='absolute right-0 bottom-0 p-5'>
     <Link to={`/job-details/${job.id}`}>         <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Details</Button>
     </Link>      </div>
         </Card>
     
             </div>
             ))}
    </div>
  )
}

export default FreelancerJobCard
