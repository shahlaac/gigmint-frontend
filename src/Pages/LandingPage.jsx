import React, { useState } from 'react'
import Header from '../Components/Header'
import { Card } from "flowbite-react";
import { FaCode } from "react-icons/fa";
import { IoColorPaletteOutline } from "react-icons/io5";
import { PiOpenAiLogoLight } from "react-icons/pi";
import { LuHandshake } from "react-icons/lu";
import { LiaPenNibSolid } from "react-icons/lia";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { MdOutlineAccountBalance } from "react-icons/md";
import { MdOutlineBalance } from "react-icons/md";
import { RiGroupLine } from "react-icons/ri";
import { GiSpanner } from "react-icons/gi";
import PageFooter from '../Components/PageFooter';
import { Link } from 'react-router-dom';










function LandingPage() {
  const [clientMethod,setClientMethod] = useState(true)
  const [freelancerMethod,setFreelancerMethod] = useState(false)

  return (
    <div>
      <Header />
      
      <div className="bg-cover bg-rounded bg-center h-150 relative mx-20  rounded-2xl  px-10" style={{ backgroundImage: "url('./src/assets/entrepreneur-1340649.jpg')" }}>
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
            <Link to={'/login'}>
            <button className=' text-teal-700 p-2 bg-white rounded btn-slide-fill focus:ring-2 '>
              Hire Freelancer
            </button></Link>
           <Link to={'/login'}> <button className=' text-teal-700 p-2 bg-white rounded btn-slide-fill focus:ring-2'>
              Work As Freelancer
            </button></Link>
          </div>

        </div>
      </div>
     <section className="mx-10 py-16 my-10 px-10">
  <h2 className="text-3xl font-bold text-center text-teal-700 mb-10">Meet Top Freelancers</h2>
  <div className="flex justify-around   text-center">
    <div className="bg-white w-100 transition-transform duration-300 hover:border hover:border-teal-300  shadow-lg  p-6 rounded shadow">
      <img src="https://www.instamojo.com/blog/wp-content/uploads/2017/09/How-to-make-money-as-a-freelancer.jpg" className="w-24 h-24 mx-auto rounded-full mb-4" />
      <h4 className="font-bold text-teal-600">Nisha R.</h4>
      <p>UI/UX Designer • 100+ Projects</p>
    </div>
    <div className="bg-white transition-transform duration-300 hover:border hover:border-teal-300    w-100 shadow-lg  p-6 rounded shadow">
      <img src="https://www.mediabistro.com/wp-content/uploads/2016/06/successful-freelancer-repeat-work_opt.jpg" className="w-24 h-24 mx-auto rounded-full mb-4" />
      <h4 className="font-bold text-teal-600">Amit K.</h4>
      <p>Full Stack Dev • 4.9★ Rating</p>
    </div>
    <div className="bg-white transition-transform duration-300 hover:border hover:border-teal-300    w-100  shadow-lg p-6 rounded shadow">
      <img src="https://www.freelancing.com.au/wp-content/uploads/2024/06/freelancer-using-chatgpt.jpg" className="w-24 h-24 mx-auto rounded-full mb-4" />
      <h4 className="font-bold text-teal-600">Zara M.</h4>
      <p>Copywriter • 300+ Gigs Completed</p>
    </div>
  </div>
</section>
<section className='mx-10'>
  <div className='mx-20 flex justify-between'>
      <h2 className="text-3xl font-bold  text-teal-700 mb-10">How GigMint Works!</h2>

  
 <div className='flex my-5'>
  <button onClick={() => {setClientMethod(true);setFreelancerMethod(false)}}   className={`rounded-l px-4 p-2   ${clientMethod ?`bg-teal-500 text-white  border border-teal-600`:` bg-white-700 text-teal-500 border border-teal-600  hover:bg-white-500 hover:text-teal-500`}`}>
    Hire Freelancer
  </button>
  <button onClick={() => {setFreelancerMethod(true);setClientMethod(false)}}   className={`rounded-r px-4 p-2   ${freelancerMethod ?`bg-teal-500  text-white border border-teal-600`:` bg-white-700 text-teal-500 border border-teal-600  hover:bg-white-500 hover:text-teal-500`}`}>
    Work As Freelancer
  </button>
</div>

  </div>
   
   {
    clientMethod?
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

 


 

  </div> :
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
   }
</section>
<section className='my-0 mx-5 space-y-9'>
  <div>
          <h2 className="text-3xl font-bold text-center  text-teal-700 mb-10">Explore Millions Of Categories</h2>

  </div>
  <div className='flex justify-center  space-x-5'>
   <Link to={'/login'}>
    <div className='w-60 flex rounded ring-2 ring-teal-500/10 justify-center flex-col text-center items-center h-50 shadow-md text-teal-500 hover:border hover:border-teal-500'>
      <FaCode  className='text-4xl'/>

      <h2>Development & IT</h2>
    </div>
   </Link>
  <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
      <IoColorPaletteOutline className='text-4xl' />
      <h2>Design & Creative</h2>

    </div></Link>
   <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
            <PiOpenAiLogoLight className='text-4xl' />

      <h2>AI Services</h2>
    </div></Link>
   <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
            <LuHandshake className='text-4xl' />

      <h2>Sales & MArketing</h2>
    </div></Link>
    <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex  justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
      
            <LiaPenNibSolid className='text-4xl' />
<h2>Writing & Translation</h2>
    </div></Link>

  </div>
   <div className='flex justify-center  space-x-5'>
    <Link to={'/login'}>
    <div className='w-60 flex rounded ring-2 ring-teal-500/10 justify-center flex-col text-center items-center h-50 shadow-md text-teal-500 hover:border hover:border-teal-500'>
      <MdOutlineAdminPanelSettings  className='text-4xl'/>

      <h2>Admin & Support</h2>
    </div></Link>
   <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
      <MdOutlineAccountBalance className='text-4xl' />
      <h2>Finance & Accounting</h2>

    </div></Link>
    <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
            <MdOutlineBalance className='text-4xl' />

      <h2>Legal</h2>
    </div></Link>
    <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex justify-center flex-col items-center text-center shadow-md text-teal-500 hover:border hover:border-teal-500'>
            <RiGroupLine className='text-4xl' />

      <h2>HR & Training</h2>
    </div></Link>
   <Link to={'/login'}>
    <div className='w-60 h-50 ring-2 ring-teal-500/10 rounded flex  justify-center flex-col items-center text-center shadow-2xl text-teal-500 hover:border hover:border-teal-500'>
      
            <GiSpanner className='text-4xl' />
<h2>Engineering & Architecture</h2>
    </div></Link>

  </div>
</section>
<section>
  <PageFooter/>
</section>


    </div>
  )
}

export default LandingPage
