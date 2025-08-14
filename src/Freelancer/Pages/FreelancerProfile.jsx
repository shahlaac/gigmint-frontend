import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FiEdit } from 'react-icons/fi';
import { Button } from 'flowbite-react';
import EditProfile from '../Components/EditProfile';
import { Carousel } from "flowbite-react";
import PageFooter from '../../Components/PageFooter';






function FreelancerProfile() {
  return (
    <div>
      <FreelancerHeader />
      <div className='my-10'>
        <div className="bg-teal-800 py-4 h-40 relative flex flex-col items-center">
          <EditProfile />
          <p className="text-xl text-white font-bold">SHAHLA AC</p>
          <p className="text-xl text-white font-bold mb-10">shahlaac00@gmail.com</p>

          <img
            className="w-32 absolute -bottom-16 rounded-full border-4 border-white"
            src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
            alt="Profile"
          />
        </div>


        <div className="mt-20 flex justify-center items-start gap-8">


          <div className="text-lg font-semibold">
            <p className='text-teal-700 font-bold'> <span className="text-teal-700 font-bold">Web Developer</span></p>

          </div>
        </div>
        <div className='mx-20 text-justify my-10'>

          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque quaerat aperiam omnis, earum laborum facilis blanditiis, in eaque numquam iure veritatis, molestias vitae at nemo voluptatem necessitatibus pariatur eos doloribus? Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae molestiae ab, molestias doloribus sit hic voluptatibus vitae aperiam itaque culpa iste dolores. Labore eum in placeat quo natus mollitia commodi.</p>
        </div>


        <div className="flex justify-evenly shadow bg-teal-700/10 gap-10 p-5 mx-20 ">
          <div className='bg-teal-700/20 rounded p-5 w-[50%] space-y-5'>
            <div className=''>
              <p className='text-xl font-bold text-teal-700'>Skills</p>
              <div className='space-x-4'>
                <button className='bg-teal-700/30 p-2 rounded '>React </button>
                <button className='bg-teal-700/30 p-2 rounded '>Html</button>
                <button className='bg-teal-700/30 p-2 rounded '>CSS</button>
                <button className='bg-teal-700/30 p-2 rounded '>Bootstrap</button>
              </div>
            </div>
            <div className=''>
              <p className='text-xl font-bold text-teal-700'>Experience</p>
              <p>Company Name : </p>
              <p>Years : </p>
            </div>
            <div className=''>
              <p className='text-xl font-bold text-teal-700'>Education</p>
              <p>University : </p>
              <p>Stream : </p>
            </div>
          </div>
          <div className='bg-teal-700/20 rounded p-5 w-[50%] space-y-5'>
            <div>
              <p className='text-xl text-teal-700 font-bold'>
                Portfolio
              </p>
              <p>http//:hdebhjdjed</p>

            </div>
            <div>
              <p className='text-xl text-teal-700 font-bold'>
                Social media Links
              </p>
              <div className='flex gap-4 my-4'>
                <FaLinkedin className='text-teal-700 cursor-pointer hover:text-teal-500' />
                <FaGithub className='text-teal-700 cursor-pointer hover:text-teal-500' />
                <FaTwitter className='text-teal-700 cursor-pointer hover:text-teal-500' />


              </div>

            </div>
          </div>




        </div>
        <div>
          <h1 className='text-center font-bold text-xl text-teal-600 mt-10'>Client Reviews</h1>
        </div>
    <div className='flex justify-center items-center my-10'>
        <div className="bg-white shadow-md rounded-2xl p-4 w-full max-w-md">
  <h3 className="text-teal-700 font-semibold text-lg">John Doe</h3>
  <p className="text-gray-700 mt-2 line-clamp-3">
    Shahla did an amazing job with our React project. Very professional, responsive, and delivered ahead of time!
  </p>
  <p className="text-sm text-teal-500 mt-1">⭐ 4.8 / 5</p>

  <a
    href="/freelancer-review/:id"
    className="mt-4 inline-block text-sm text-teal-600 underline hover:text-teal-800"
  >
    View All Reviews
  </a>
</div>
    </div>


      </div>
      <PageFooter/>
    </div>
  )
}

export default FreelancerProfile
