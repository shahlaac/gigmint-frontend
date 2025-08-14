import React, { useState } from 'react'
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { googleloginAPI, loginAPI } from '../../services/allAPIs';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode'
import {  Modal, ModalBody, ModalHeader } from "flowbite-react";
import { FaUserTie, FaLaptopCode } from "react-icons/fa"; 







function Auth() {
    const [role, setRole] = useState('');
    console.log(role);
    
  
  const navigate = useNavigate();
  const[showgoogle,setshowgoogle] = useState(false)
  const [openModal, setOpenModal] = useState(false);

  const [userDetails, setUserDetails] = useState({

    email: "",
    password: "",


  })
  console.log(userDetails);

  const handleLogin = async () => {
    const { email, password } = userDetails
    if (!email || !password) {
      toast.warn("Please fill the form", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      })

    } else {
      try {
        const result = await loginAPI(userDetails)
        console.log(result);
        if (result.status == 200) {
          sessionStorage.setItem('existingUser', JSON.stringify(result.data.existingUser
          ))
          sessionStorage.setItem('token',(result.data.token
          ))

          toast.success("login Successfull", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })

          setUserDetails({
            username: "",
            email: "",
            password: ""
          })
          setTimeout(() => {
            if (result.data.existingUser.role === 'freelancer') {
              navigate('/freelancer-dashboard');
            } else if (result.data.existingUser.role === 'client') {
              navigate('/client-dashboard');
            } else if (result.data.existingUser.role === "admin") {
              navigate('/admin-dashboard');
            }
          }, 2000);
        } else {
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


      } catch (err) {
        console.log(err);

      }
    }

  }

const handleGoogleAuth=async(credentialResponse)=>{
  console.log(credentialResponse);
  const decode = jwtDecode(credentialResponse.credential)
  console.log(decode);
  try {
    const result = await googleloginAPI({username:decode.name,email:decode.email,password:'googlepswd',photo:decode.picture,role})
  console.log(result);
  if(result.status == 200){
    sessionStorage.setItem('existingUser',JSON.stringify(result.data.user))
    console.log("Token type:", typeof result.data.token);
console.log("Token value:", result.data.token);
    sessionStorage.setItem('token', result.data.token)
      toast.success("login Successfull", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })

          setUserDetails({
            username: "",
            email: "",
            password: ""
          })
          setTimeout(() => {
            if (result.data.user.role === 'freelancer') {
              navigate('/freelancer-dashboard');
            } else if (result.data.user.role === 'client') {
              navigate('/client-dashboard');
            } else if (result.data.user.role === "admin") {
              navigate('/admin-dashboard');
            }
          }, 2000);
        } else {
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
    
  } catch (error) {
    console.log(err);
    
    
  }
  
  
  

}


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
              <input onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="email1" type="email" placeholder="name@gmail.com" required />
            </div>
            <div>
              <div className="mb-2 block">
                <Label className='!text-teal-700' htmlFor="password1">Your password</Label>
              </div>
              <input onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} className='bg-teal-700/10 w-[460px] rounded border border-teal-500  ring-teal-500' id="password1" type="password" placeholder='password' required />

            </div>


          </form>
          <Button onClick={handleLogin} className='!bg-teal-600 my-9 hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300' type="submit">Login</Button>

          <div>
            <h2 className='text-center text-teal-600'>
              Don't have a GigMint account ?
              <Link to={'/usertype'}><button className='font-bold cursor-pointer ms-2 hover:underline hover:text-teal-800'>
                Register
              </button></Link>
            </h2>
            <p>-----------------------------or--------------------------</p>
           
           

              {/* //modal fo role selection */}
              <Modal className='' show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
      <ModalHeader/>
        <ModalBody className='!bg-white p-5 rounded'>
         
           <div className="flex justify-center gap-10 ">
                    <label
                      htmlFor="client"
                      className={`cursor-pointer p-6 w-72 h-44 border-2 rounded-xl flex flex-col items-center justify-center shadow-md transition-all duration-300
                        ${role === 'client' ? 'border-teal-600 bg-teal-50' : 'border-gray-300'}
                      `}
                      onClick={() => {setRole('client');setshowgoogle(true);setOpenModal(false)}}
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
                      onClick={() => {setRole('freelancer');setshowgoogle(true);setOpenModal(false)}}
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
        </ModalBody>
      </Modal>
              {
                showgoogle ?
                 (<GoogleLogin
            
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleAuth(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />): <div className='flex justify-center items-center'>
              <Button onClick={() => setOpenModal(true)} className='!bg-teal-600 my-9  hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300'>
                SignIn With Google
              </Button>
            </div>
              }
            
          </div>
        </div>
      </div>
      <ToastContainer />


    </div>
  )
}

export default Auth
