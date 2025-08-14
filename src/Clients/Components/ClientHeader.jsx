import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import {Link } from 'react-router-dom'
import ThemeToggle from '../../Components/ThemeToggle';
import { Dropdown, DropdownDivider, DropdownItem } from "flowbite-react";
import { useLocation } from 'react-router-dom';





function ClientHeader() {
  const location = useLocation()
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
               src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
               alt="Profile"
               className="w-[50px] h-[50px] rounded-full cursor-pointer"
             />
           )}>
             {/* <img src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" /> */}
                 <DropdownItem className='!bg-teal-600'><Link to={'/client-profile'}>Profile</Link></DropdownItem>

           <DropdownItem className='!bg-teal-600'><Link>Logout</Link></DropdownItem>
           
           
         </Dropdown>
             <NavbarToggle />
           </div>
      <NavbarCollapse >
        <NavbarLink className='relative group !text-teal-700 font-semibold' href="/client-dashboard" active>
          Home
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 focus:w-full transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='relative group !text-teal-700 font-semibold' href="/client-post-job">My Jobs
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
         <NavbarLink className='relative group !text-teal-700 font-semibold' href="/HiredFreelancers">Hired
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/view-payments">Payments
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/client-message">Message
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/ViewAllFreelancers">Freelancers
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        {/* <NavbarLink className='!relative group !text-teal-700 font-semibold' href="/client-profile">Profile
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-teal-700 transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink> */}

        {/* {[
  { label: "Home", path: "/client-dashboard" },
  { label: "My Jobs", path: "/client-post-job" },
  { label: "Hired", path: "/HiredFreelancers" },
  { label: "Payments", path: "/view-payments" },
  { label: "Message", path: "/client-message" },
  { label: "Freelancers", path: "/ViewAllFreelancers" },
  { label: "Profile", path: "/client-profile" }
].map(({ label, path }) => (
  <NavbarLink
    key={path}
    as={Link}
    to={path}
    className="relative group !text-teal-700 font-semibold"
  >
    {label}
    <span
      className={`absolute left-0 -bottom-1 h-0.5 bg-teal-700 transition-all duration-300
        ${location.pathname === path ? 'w-full' : 'w-0 group-hover:w-full'}
      `}
    ></span>
  </NavbarLink>
))} */}

      </NavbarCollapse>
      <ThemeToggle/>
    </Navbar>
    </div>
  )
}

export default ClientHeader
