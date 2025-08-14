import React from 'react'
import ClientHeader from '../Components/ClientHeader'
import PostedJobCard from '../Components/PostedJobCard'
import { Link } from 'react-router-dom'
import PageFooter from '../../Components/PageFooter'


function ClientDashboard() {
  return (
    <div>
    <ClientHeader/>


  <div className="bg-cover bg-rounded bg-center h-150 relative mx-20  rounded-2xl  px-10" style={{ backgroundImage: "url('./src/assets/entrepreneur-1340649.jpg')" }}>
        <div className="absolute inset-0 bg-teal-950 opacity-50 rounded-2xl"></div>

        <div className='absolute text-white top-30 w-[] mx-10'>
          <h1 className='text-6xl font-bold'>A platform built for doers and dreamers : discover work and talent with GigMint</h1>
          <ul className='mx-10 mt-10 space-y-2 fond-bold text-xl'>
            <li className='list-disc'> Connect with skilled freelancers across every industry</li>
            <li className='list-disc'>Find any service — from tech to design, all in one place</li>
            <li className='list-disc'> Pay only for results — satisfaction guaranteed</li>
            <li></li>
          </ul>
          <div className='flex gap-3 mx-10 mt-10'>
            <Link to={'/client-post-job'}>
            <button className='bg-white text-teal-700 p-2 rounded btn-slide-fill focus:ring-2 '>
              Post a Job
            </button>
            </Link>
           
          </div>

        </div>
      </div>

      <div className='px-20 mt-20'>
   <h2 className="text-3xl font-bold  text-teal-700 mb-10">How GigMint Works!</h2>
</div>

       <div className='flex justify-around mx-10'>
   
<div className="w-100 h-96  rounded-lg overflow-hidden group relative">
  <div className="h-48 w-full">
    {/* <img
      src="https://verpex.com/assets/uploads/images/blog/How-to-Become-a-Freelancer-in-30-Days_2024-09-13-113253_zauv.webp?v=1726227185"
      alt="Freelancer"
      className="w-full h-full object-cover"
    /> */}
    <video className=' w-full h-48 object-cover' loop autoPlay controls src="./src/assets/postjob.mp4"></video>

  </div>

  <div className=" py-2">
    <h3 className="text-lg font-semibold text-center text-teal-700">
      Posting a Job is Always Free
    </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-center text-teal-600 mb-2">
      Get matched with skilled freelancers without any cost.
    </p>
    <button className="bg-teal-500  text-white w-full text-sm px-4 py-2 rounded hover:bg-teal-700">
      Post a Job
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
    <video className=' w-full h-48 object-cover' loop autoPlay controls src="./src/assets/bidding.mp4"></video>

  </div>

  <div className=" py-2">
    <h3 className="text-lg font-semibold text-teal-700 text-center">
      Get proposals and hire 
    </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-teal-600 text-center mb-2">
      View Freelancers before hiring
    </p>
    <button className="bg-teal-500 text-white w-full text-sm py-2 rounded hover:bg-teal-700">
      Explore Freelancers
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
    <video className=' w-full h-48 object-cover' loop autoPlay controls src="./src/assets/Payment.mp4"></video>

  </div>

  <div className=" py-2">
    <h3 className="text-lg text-center font-semibold text-teal-700">
Pay when work is done    </h3>
  </div>

  <div className="absolute bottom-15 left-0 w-full px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <p className="text-sm text-teal-600 text-center mb-2">
Release payments after approving work, by milestone or upon project completion.    </p>
    <button className="bg-teal-500 w-full text-white text-sm px-4 py-2 rounded hover:bg-teal-700">
      View Pricing
    </button>
  </div>
</div>

 


 

  </div>

    {/* <div className='mx-10 my-10'>
      <h1 className='text-xl text-teal-700 font-bold'>Your Jobs</h1>
      <PostedJobCard />
    </div> */}
    <PageFooter/>
    </div>
  )
}

export default ClientDashboard
