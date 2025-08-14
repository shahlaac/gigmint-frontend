import { Button } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'
Button

function Pnf() {
  return (
    <div>
      <div className='flex justify-center items-center mt-20'>
        <h1 className='font-bold text-4xl text-teal-600'>Looking For Something ?!!</h1>
      </div>
      <div className='flex justify-center items-center my-10'><img className='w-50' src="https://www.upwork.com/static/ui-images/1.0.4/air3/svg/illustrations/alien.svg" alt="" /></div>
     
      <div className='flex justify-center items-center '>
        <h1 className='text-2xl text-teal-600'>We can't find this page. But We can help you get more oppurtunities</h1>
      </div>

       <div className='flex justify-center items-center my-10'>
        <Link  to='/'>
        
           <Button className='!bg-teal-600 hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300'>Home</Button>
        
     </Link>
      </div>
      
    </div>
  )
}

export default Pnf
