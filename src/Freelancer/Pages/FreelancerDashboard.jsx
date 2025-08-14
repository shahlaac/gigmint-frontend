import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import { Button } from 'flowbite-react'


import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import PageFooter from '../../Components/PageFooter';
import { Carousel } from "flowbite-react";
import BidCard from '../Components/BidCard';
import { FiSearch } from "react-icons/fi";





function FreelancerDashboard() {
  const jobs = [
  { id: 1, title: 'Web Developer', description: 'Build a website', bid: 5000 },
  { id: 2, title: 'App Designer', description: 'Design a mobile app', bid: 6000 },
];
  return (
    <div>
      <FreelancerHeader />

      <div>
       <div className="ms-5 mt-10 flex justify-between items-center px-4">
  <h1 className="font-bold text-4xl text-teal-700">
    Welcome Freelancer!
  </h1>

  <div className="flex items-center w-[350px] bg-white border border-teal-300 rounded-lg px-3 py-2 shadow-sm">
    <FiSearch className="text-teal-700 mr-2 text-lg" />
    <input
      type="text"
      placeholder="Search by job title, skill or keyword"
      className="w-full focus:border-teal-700  focus:!ring-teal-700 focus:outline-none text-teal-700 placeholder-teal-800"
    />
  </div>
</div>
         <div className="bg-cover bg-rounded bg-center h-150 relative mx-20 my-10  rounded-2xl  px-10" style={{ backgroundImage: "url('./src/assets/entrepreneur-1340649.jpg')" }}>
        <div className="absolute inset-0 bg-teal-950 opacity-50 rounded-2xl"></div>

        <div className='absolute  top-30 w-[] mx-10'>
          <h1 className='text-6xl text-white  font-bold'>A platform built for doers and dreamers : discover work and talent with GigMint</h1>
          <ul className='mx-10 mt-10 space-y-2 fond-bold text-xl'>
            <li className='list-disc text-white'> Connect with skilled freelancers across every industry</li>
            <li className='list-disc text-white'>Find any service — from tech to design, all in one place</li>
            <li className='list-disc text-white'> Pay only for results — satisfaction guaranteed</li>
            <li></li>
          </ul>
          <div className='flex gap-3 mx-10 mt-10'>
            
            <Link to={'/find-works'}><button className=' text-teal-700 p-2 bg-white rounded btn-slide-fill focus:ring-2'>
              Work As Freelancer
            </button></Link>
          </div>

        </div>
      </div>



      <h2 className="mx-20 text-3xl font-bold  text-teal-700 mb-10">How GigMint Works!</h2>



       <div className='flex justify-around mx-10'>
   
<div className="w-100 h-96  rounded-lg overflow-hidden group relative">
  <div className=" w-full">
    {/* <img
      src="https://verpex.com/assets/uploads/images/blog/How-to-Become-a-Freelancer-in-30-Days_2024-09-13-113253_zauv.webp?v=1726227185"
      alt="Freelancer"
      className=""
    /> */}
    <video className=' w-full h-48 object-cover' loop autoPlay muted src="./src/assets/profile.mp4"></video>
  </div>

  <div className=" py-2">
    <h3 className="text-lg font-semibold text-center text-teal-700">
      Find clients and remote jobs
    </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-center text-teal-600 mb-2">
     Create your profile to highlight your best work and attract top clients.
    </p>
    <button className="bg-teal-500  text-white w-full text-sm px-4 py-2 rounded hover:bg-teal-700">
     Create Profile
    </button>
  </div>
</div>


<div className="w-100 h-96  rounded-lg  overflow-hidden group relative">
  <div className="h-48 w-full">
    {/* <img
      src="https://super-monitoring.com/blog/wp-content/uploads/2019/07/freelancers.jpg"
      alt="Freelancer"
      className="w-full h-full object-cover"
    /> */}
    <video className=' w-full h-48 object-cover' loop autoPlay  src="./src/assets/makebid.mp4"></video>

  </div>

  <div className=" py-2">
    <h3 className="text-lg font-semibold text-teal-700 text-center">
      Submit proposals for work
    </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-teal-600 text-center mb-2">
      Negotiate rates for the projects you want and win the bid.
    </p>
    <button className="bg-teal-500 text-white w-full text-sm py-2 rounded hover:bg-teal-700">
      Search job
    </button>
  </div>
</div>



<div className="w-100 h-96  rounded-lg  overflow-hidden group relative">
  <div className="h-48 w-full">
    {/* <img
      src="https://www.payoneer.com/wp-content/uploads/boost-cross-border-payment-capabilities.jpg"
      alt="Freelancer"
      className="w-full h-full object-cover"
    /> */}
    <video className=' w-full h-48 object-cover' loop autoPlay  src="./src/assets/earnings.mp4"></video>

  </div>

  <div className=" py-2">
    <h3 className="text-lg text-center font-semibold text-teal-700">
Get paid as you deliver work   </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-teal-600 text-center mb-2">
Land a contract, do the work you love, and get paid on time.  </p>
    <button className="bg-teal-500 w-full text-white text-sm px-4 py-2 rounded hover:bg-teal-700">
Estimate Earnings    </button>
  </div>
</div>

 


 

  </div>

        

        
        <div className='my-10'>
          <h1 className='font-bold text-2xl text-teal-700 ms-20'>Jobs You Might Interested</h1>
        </div>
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
      <PageFooter/>
    </div>
  )
}

export default FreelancerDashboard
