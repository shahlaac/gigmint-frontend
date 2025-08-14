import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import {Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle';



function Header() {
  return (
    <div>
     

      <Navbar fluid rounded variant="underline" className='!bg-teal-200/10 dark:bg-gray-900 transition-colors duration-300'>
      <NavbarBrand href="" className=' p-2 rounded'>
        <img src="./src/assets/gigmint.png" className="mr-3  w-30 sm:h-9" alt="gigmint logo" />
        
        
      
       
       </NavbarBrand>
      <div className="flex md:order-2">
   <Link to={'./login'}>     <Button className='!bg-teal-600 hover:!bg-white focus:ring-2 focus:!ring-teal-600 hover:border hover:border-teal-600 hover:text-teal-600 hover:font-bold transition-all duration-300 dark:bg-white dark:text-teal-700 dark:hover:!bg-teal-700 dark:hover:text-white' >Get started</Button></Link>
        <NavbarToggle />
      </div>
      {/* <NavbarCollapse >
        <NavbarLink className='relative group !text-teal-700 dark:text-white font-semibold' href="#" active>
          Home
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 !bg-teal-700 dark:bg-white transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='relative group !text-teal-700 dark:text-white font-semibold' href="#">About
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 !bg-teal-700 dark:bg-white transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 dark:text-white font-semibold' href="#">Services
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 !bg-teal-700 dark:bg-white transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 dark:text-white font-semibold' href="#">Pricing
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 !bg-teal-700 dark:bg-white transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
        <NavbarLink className='!relative group !text-teal-700 dark:text-white font-semibold' href="#">Contact
                      <span className="absolute left-0 -bottom-1 h-0.5 w-0 !bg-teal-700 dark:bg-white transition-all duration-400 group-hover:w-full"></span>

        </NavbarLink>
      </NavbarCollapse> */}
       <ThemeToggle/>
      
    </Navbar>
   
    </div>
  )
}

export default Header
