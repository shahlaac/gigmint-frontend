import { Button, Label } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function FreelancerRegister() {
  return (
     <div >
          <div>
            <img className='w-[200px] mt-3' src="/src/assets/gigmint.png" alt="" />
    
          </div>
    
         
        <div className='flex flex-col justify-center items-center '>
           <div className='flex flex-col w-[700px] mt-20  px-30 py-5  shadow'>
          <h1 className='font-bold text-center text-2xl text-teal-700 mb-8'>Login To GigMint</h1>
         <form className="flex w-[30%] flex-col gap-4 ">
          <div>
            <div className="mb-2 block">
              <Label className='!text-teal-700' htmlFor="email1">Your email</Label>
            </div>
            <input className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="email1" type="email" placeholder="name@gmail.com" required />
          </div>
          <div>
            <div className="mb-2 block">
              <Label className='!text-teal-700' htmlFor="password1">Your password</Label>
            </div>
            <input className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="password1" type="password" placeholder='password' required />
            
          </div>
         
         
        </form>
         <Button onClick={handleLogin} className='!bg-teal-600 my-9 hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300'  type="submit">Login</Button>  
    
         <div>
    <h2 className='text-center text-teal-600'>
      Don't have a GigMint account ?
      <Link to={'/usertype'}><button className='font-bold cursor-pointer ms-2 hover:underline hover:text-teal-800'>
        Register
      </button></Link>
    </h2>
         </div>
         </div>
        </div>
                   {/* <ToastContainer /> */}
    
    
        </div>
  )
}

export default FreelancerRegister
