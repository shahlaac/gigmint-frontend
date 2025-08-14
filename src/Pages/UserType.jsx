import { Button, Label } from 'flowbite-react';
import React, { useState } from 'react';
import { FaUserTie, FaLaptopCode } from "react-icons/fa"; 
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI, registerAPI } from '../../services/allAPIs';
import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';



function UserType() {
  const navigate = useNavigate()
  const [role, setRole] = useState('');
  console.log(role);
  const [userDetails,setUserDetails] = useState({
    username:"",
    email:"",
    password:"",
   

  })
  console.log(userDetails);


  
  
 const handleRegister = async()=>{
  const {username,email,password} = userDetails
  if(!username || !email || !password ){
    alert("please fill the form")
  }else{
    //api call for register
    try{
      const result = await registerAPI({ ...userDetails, role })
    console.log(result);
    if(result.status == 200 ){
      console.log(result.data._id);
      
      toast.success("register Successfull", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })
      if(result.data.role == 'freelancer'){
         
        setUserDetails({
            username: "",
            email: "",
            password: ""
          })
          setTimeout(() => {
             navigate(`/freelancer-onboarding/${result.data._id}`)
          }, 4000)
           
          

      }else{
        setUserDetails({
            username: "",
            email: "",
            password: ""
          })

          setTimeout(() => {
            navigate(`/clientDetails/${result.data._id}`)
          }, 4000)
         
            

      }
    }else {
          toast.error(result.response.data, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })
        }
    }catch(err){
       console.log(err);


    }
    
  }

 }

 



  return (
    <div className='mb-10'>
      <div>
        <img className='w-[200px] mt-3' src="/src/assets/gigmint.png" alt="" />
      </div>
      <div className="flex flex-col items-center ">
        <h1 className='font-bold text-center text-2xl text-teal-700 mb-8 my-3'>Join as Client or Freelancer</h1>
        
        <div className="flex justify-center gap-10 ">
          <label
            htmlFor="client"
            className={`cursor-pointer p-6 w-72 h-44 border-2 rounded-xl flex flex-col items-center justify-center shadow-md transition-all duration-300
              ${role === 'client' ? 'border-teal-600 bg-teal-50' : 'border-gray-300'}
            `}
            onClick={() => setRole('client')}
          >
            <FaUserTie className="text-3xl text-teal-700 mb-2" />
            <h3 className="text-lg font-bold text-teal-700">Hire a Freelancer</h3>
            <p className="text-sm text-gray-600 text-center mt-2">
              Post a project and get bids from top freelancers.
            </p>
            <input
              type="radio"
              id="client"
              name="userType"
              className="hidden"
            />
          </label>

          <label
            htmlFor="freelancer"
            className={`cursor-pointer p-6 w-72 h-44 border-2 rounded-xl flex flex-col items-center justify-center shadow-md transition-all duration-300
              ${role === 'freelancer' ? 'border-teal-600 bg-teal-50' : 'border-gray-300'}
            `}
            onClick={() => setRole('freelancer')}
          >
            <FaLaptopCode className="text-3xl text-teal-700 mb-2" />
            <h3 className="text-lg font-bold text-teal-700">Work as Freelancer</h3>
            <p className="text-sm text-gray-600 text-center mt-2">
              Find jobs, submit proposals, and grow your career.
            </p>
            <input
              type="radio"
              id="freelancer"
              name="userType"
              className="hidden"
            />
          </label>
        </div>

        <div className='flex justify-center items-center mt-8'>
          {role ? (
            role === 'client' ? (
              <>
                <div className='flex flex-col justify-center items-center '>
                  <div className='flex flex-col w-[700px] mt-0  px-30 py-5  shadow'>
                    <h1 className='font-bold text-center text-2xl text-teal-700 mb-8'>Register To GigMint as a Client</h1>
                    <form className="flex w-[30%] flex-col gap-4 ">
                       <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="email1">User Name</Label>
                        </div>
                        <input
                        onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})}
                        className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' type="text" placeholder="User Name" required />
                      </div>
                      <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="email1">Your email</Label>
                        </div>
                        <input  onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500'type="email" placeholder="name@gmail.com" required />
                      </div>
                      <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="password1">Your password</Label>
                        </div>
                        <input  onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="password1" type="password" placeholder='password' required />
                      </div>
                    </form>
                    <div className='flex justify-center items-center mb-5'>
                       <Link to={''}>
                  <button onClick={handleRegister} className='px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition mt-6'>
                    Join As a Client
                  </button>
                </Link> 
                    </div>
                    <div>
                      <h2 className='text-center text-teal-600'>
                        Already have a GigMint account ?
                        <Link to={'/login'}><button className='font-bold cursor-pointer ms-2 hover:underline hover:text-teal-800'>
                          Login
                        </button></Link>
                      </h2>
                    </div>
                    
                  </div>
                  
                </div>
               
              </>
            ) : (
              <>
                <div className='flex flex-col justify-center items-center '>
                  <div className='flex flex-col w-[700px] mt-0  px-30 py-5  shadow'>
                    <h1 className='font-bold text-center text-2xl text-teal-700 mb-8'>Register To GigMint as a Freelancer</h1>
                    <form className="flex w-[30%] flex-col gap-4 ">
                       <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="email1">UserName</Label>
                        </div>
                        <input  onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500'  type="text" placeholder="User Name" required />
                      </div>
                      <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="email1">Your email</Label>
                        </div>
                        <input  onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' type="email" placeholder="name@gmail.com" required />
                      </div>
                      <div>
                        <div className="mb-2 block">
                          <Label className='!text-teal-700' htmlFor="password1">Your password</Label>
                        </div>
                        <input  onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="password1" type="password" placeholder='password' required />
                      </div>
                    </form>
                   <div className='flex justify-center items-center mb-5'>
                      <Link to={''}>
                      <button
                      onClick={handleRegister}
                      className='mt-10 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition'>
                        Apply As a Freelancer
                      </button>
                    </Link>
                  </div>
                  <div>
                      <h2 className='text-center text-teal-600'>
                        Already have a GigMint account ?
                        <Link to={'/login'}><button  className='font-bold cursor-pointer ms-2 hover:underline hover:text-teal-800'>
                          Login
                        </button></Link>
                      </h2>
                    </div>
                  
                  </div>
                </div>
              </>
            )
          ) : (
            <button className='px-6 py-2 mt-10 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed' disabled>
              Create Account
            </button>
          )}
        </div>

       
      </div>
       <ToastContainer />
    </div>
  );
}

export default UserType;
