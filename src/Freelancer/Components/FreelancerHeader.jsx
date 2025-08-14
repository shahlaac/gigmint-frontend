import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import {Link } from 'react-router-dom'
import { Dropdown, DropdownDivider, DropdownItem } from "flowbite-react";
import ThemeToggle from '../../Components/ThemeToggle';
import { useState } from 'react';
import { useEffect } from 'react';



function FreelancerHeader() {
  const [token,setToken] = useState("")
  const [freelancerData,setFreelancerData] = useState({})
  
  useEffect(()=>{
    const freelancerDetails = JSON.parse(sessionStorage.getItem("existingUser"))
  console.log(freelancerDetails);
  const userToken = sessionStorage.getItem("token")

  if(userToken){
    setToken(userToken)
    setFreelancerData(freelancerDetails)
  }

  },[token])
  console.log(freelancerData);
  console.log(token);

  
  
  return (
    <div>
      <Navbar fluid rounded className='!bg-teal-200/10'>
      <NavbarBrand href="" className=' p-2 rounded'>
        <img src="../src/assets/gigmint.png" className="mr-3  w-30 sm:h-9" alt="gigmint logo" />
        
        
      
       
       </NavbarBrand>
     
      <div className="flex md:order-2">
   {/* <Link to={'./login'}>     <Button className='!bg-teal-600 hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300' >Get started</Button></Link> */}
      <Dropdown 
      className='!bg-teal-700 p-3'
       renderTrigger={() => (
        <img
          src={freelancerData.profile ? freelancerData.profile:"https://cdn-icons-png.flaticon.com/512/8608/8608769.png"}
          alt="Profile"
          className="w-[50px] h-[50px] rounded-full cursor-pointer"
        />
      )}>
        {/* <img src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" /> */}
      <DropdownItem className='!bg-teal-600'><Link to={'/freelancer-profile'}>Profile</Link></DropdownItem>
      <DropdownItem className='!bg-teal-600'><Link>Logout</Link></DropdownItem>
      
    </Dropdown>
        <NavbarToggle />
      </div>
      <NavbarCollapse >
        <NavbarLink className='relative group !text-teal-700 font-semibold' href="/freelancer-dashboard" active>
          Home
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='relative group !text-teal-700 font-semibold' href="/find-works">Find Work
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/my-works">My Works
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
         <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/freelancer-proposals">My Bids
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/freelancer-messages">Message
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/earnings">My Earnings
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
      </NavbarCollapse>
       <ThemeToggle/>
    </Navbar>
      
    </div>
  )
}

export default FreelancerHeader
