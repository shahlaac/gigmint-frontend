import React from 'react'
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { useThemeMode, DarkThemeToggle } from 'flowbite-react';



function AdminHeader() {
    const { mode, toggleMode } = useThemeMode();

  return (
    <div>
 <Navbar fluid rounded  className='!bg-teal-200/10 dark:bg-gray-900 dark:text-white'>
      <NavbarBrand href="" className=' p-2 rounded'>
              <img src="./src/assets/gigmint.png" className="mr-3  w-30 sm:h-9" alt="gigmint logo" />
              
              
            
             
             </NavbarBrand>
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
          }
        >
         
          <DropdownItem>Logout</DropdownItem>
          <DarkThemeToggle/>
          
        </Dropdown>
        <NavbarToggle />
      </div>
     
    </Navbar>

    
    </div>
  )
}

export default AdminHeader
