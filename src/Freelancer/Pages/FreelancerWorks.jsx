import { Button, Card } from 'flowbite-react'
import React, { useState } from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import FreelancerJobCard from '../Components/FreelancerJobCard'
import { Link } from 'react-router-dom'
import PageFooter from '../../Components/PageFooter'



function FreelancerWorks() {
  const [jobstatus,setjobStatus] = useState('pending')
  return (
    <div>
      <FreelancerHeader/>

      <div className='my-10'>
       <div className='flex items-center justify-center my-5'>
  <button onClick={() => {setjobStatus('pending')}}   className={`rounded-l px-4 p-2   ${jobstatus === 'pending' ?`bg-teal-500 text-white border border-teal-600`:` bg-white-700 text-teal-500 border border-teal-600  hover:bg-white-500 hover:text-teal-500`}`}>
   Approved Works
  </button>
  <button onClick={() => {setjobStatus('completed')}}   className={`rounded-r px-4 p-2   ${jobstatus === 'completed' ?`bg-teal-500 text-white border border-teal-600`:` bg-white-700 text-teal-500 border border-teal-600  hover:bg-white-500 hover:text-teal-500`}`}>
    Completed Works
  </button>
</div>
<div>
 {
  jobstatus === 'pending' ?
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
               <div className='absolute right-0 bottom-0 flex gap-5 p-5'>
                <Link  to={'/Approved-job-details/:jobid'}>
                 <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Details</Button>
                </Link>
<Link to={'/freelancer-messages/:clientId'}>
                 <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>Message</Button>
</Link>
               </div>
             </Card>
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
               <div className='absolute right-0 bottom-0 flex gap-5 p-5'>
                <Link  to={'/Approved-job-details/:jobid'}>
                 <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Details</Button>
                </Link>
<Link to={'/freelancer-messages/:clientId'}>
                 <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>Message</Button>
</Link>
               </div>
             </Card>
  </div>
  
  :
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
               <div className='absolute right-0 bottom-0 flex gap-5 p-5'>
                <img width={'100px'} src="https://png.pngtree.com/png-clipart/20240302/original/pngtree-payment-receved-stamp-design-vector-png-image_14479495.png" alt="" />
               </div>
             </Card>
  </div>

 }
</div>

      </div>
      <PageFooter/>
     
    </div>
  )
}

export default FreelancerWorks
