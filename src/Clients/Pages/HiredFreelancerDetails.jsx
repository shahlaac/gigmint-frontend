import { Button } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'
import ClientHeader from '../Components/ClientHeader'
import ReviewForm from '../Components/ReviewForm'
import PageFooter from '../../Components/PageFooter'



function HiredFreelancerDetails() {
  return (
   

    <div>
         <ClientHeader/>
        <div className='my-10 px-10 '>
    <div>
      <div className='mb-5 flex justify-between mx-20'>
        <h1 className='text-center text-2xl font-bold text-teal-700'>Job Title : Data Entry</h1>
        <Link to={'/ViewSumbittedWork/:id'}>
        <Button className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>Submitted Work</Button>
        
        </Link>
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
      
        <div class="flex gap-5 justify-end ">
          <ReviewForm/>
  

        <Link to={'/payment-form'}>
         <Button
         
          className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
          Pay
        </Button>

        </Link>
      <Link to={'/Client-Message/:id'}>
         <Button
         
          className='!bg-teal-700 hover:!bg-teal-600  cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
         Message
        </Button>
      </Link>
           
  

</div>  



    </div>

   </div> 
   <PageFooter/>
      
    </div>
  )
}

export default HiredFreelancerDetails
