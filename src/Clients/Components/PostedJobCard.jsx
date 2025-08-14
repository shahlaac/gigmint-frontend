import { Button, Card } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function PostedJobCard({allJobs}) {
  console.log(allJobs);
  
  return (
    <div>
     <div>
            {
              allJobs.length>0? allJobs.map(item=>
                   
             <Card href="#" className="mx-15 !bg-teal-700/10 border-none shadow-lg my-10 relative">
           <h5 className="text-2xl font-bold tracking-tight text-teal-700">
            {item.title}
           </h5>
           <p className="font-normal ">
             description : 
             {item.description}
           </p>
           <div className='flex gap-5 text-gray-600'>
             <p className="font-normal ">
             Skills required: {item.skills}
           </p>
            
     
            <p className="font-normal ">
             Duration : {item.duration}
           </p>
           <p className="font-normal ">
             Bids recieved : 20
           </p>
           </div>
           <div className='absolute right-0 bottom-0 p-5'>
     <Link to={`/client-job-details/${item._id}`}>         <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Details</Button>
     </Link>      </div>
         </Card>
              ) :"No jobs Posted Yet!"
            }

         
     
             </div>
    </div>
  )
}

export default PostedJobCard
