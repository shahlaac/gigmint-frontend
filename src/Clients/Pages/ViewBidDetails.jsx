import React from 'react'
import ClientHeader from '../Components/ClientHeader'
import { Link } from 'react-router-dom'
import { Button } from 'flowbite-react'
import ViewFreelancer from '../Pages/ViewFreelancer'



function ViewBidDetails() {
  return (
    <div>
      <ClientHeader/>
     <div className='my-10 px-10 '>
    <div>
      <div className='mb-5'>
        <h1 className='text-center text-2xl font-bold text-teal-700'>Job Title : Data Entry</h1>
      </div>
      <div className='flex gap-5 justify-evenly items-center mb-5'>
         <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
         <p><span className='text-xl text-teal-700 font-bold'>Freelancer Name : </span>Jhon Doe</p>
        <h2><span className='text-xl text-teal-700 font-bold'>Bid Amount : </span>$20</h2>
        <h2><span className='text-xl text-teal-700 font-bold'>Estimated Duration :</span> 5 days</h2>
       



       </div>
       <div className='mb-5'>
        <p className='text-justify'><span className='text-2xl text-teal-700 font-bold'>Cover Letter :</span> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae minima, et, officia eligendi aliquam animi cum commodi ducimus deserunt accusamus numquam nisi placeat. Architecto fuga accusantium tempora odit! Iure, soluta! Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet id atque, provident vitae, et porro repellat rerum quaerat aperiam voluptas neque ut quibusdam est! Quos sunt ut consequatur veniam ab? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio nam deserunt vitae quod eius modi libero cupiditate tenetur at ipsa aliquam accusantium ex dolore pariatur deleniti molestiae, laudantium fugit omnis.</p>
       


       </div>
       <div className='space-y-5'>
        <h1 className='text-center'><span className='text-2xl text-teal-700 font-bold'>Portfolio   </span> </h1>
        <h1><span className='text-xl text-teal-700 font-bold'>Project title  : data entry</span> </h1>
        <h1 className='text-justify'><span className='text-xl text-teal-700 font-bold'>Description : </span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam fugiat quisquam adipisci aliquam saepe explicabo nostrum in accusantium dolor odit doloribus consectetur, ullam sapiente! Fugiat atque laborum impedit nulla quod! Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos nemo impedit, quia, facilis delectus mollitia nam incidunt distinctio qui quas praesentium! Labore repudiandae iste culpa et nobis ab magni harum? </h1>
        <h1><span className='text-xl text-teal-700 font-bold'>Link  : </span>https//:jwdjwh/skdjdj/lsij </h1>
        <h1><span className='text-xl text-teal-700 font-bold'>Attachments :  </span> </h1>
        <div className='flex gap-5'>
        <img width={'200px'} src="https://i.pinimg.com/736x/7a/d9/0d/7ad90d015717206231ddd05eb977f5d7.jpg" alt="" />
        <img width={'200px'} src="https://cdn3.f-cdn.com//files/download/126258131/1238568-data-entry.jpg?width=780&height=416&fit=crop" alt="" />

        </div>





       </div>
        <div class="flex gap-5 justify-end ">
  

        <Link to={'/HiredFreelancerDetails/:id'}>
         <Button
         
          className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
          Hire
        </Button>

        </Link>

        <Link to={'/view-freelancer/:id'}>
         <Button
         
          className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
         View Freelancer
        </Button>

        </Link>

       
           
  

</div>  



    </div>

   </div> 
    </div>
  )
}

export default ViewBidDetails
