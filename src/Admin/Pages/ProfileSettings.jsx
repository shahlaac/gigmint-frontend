import { Button, Label } from 'flowbite-react'
import React from 'react'
import { FiEdit } from 'react-icons/fi'
import {
  
  Drawer,
  DrawerHeader,
  DrawerItems,
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
  TextInput,
} from "flowbite-react";
import { useState } from "react";
import { FaEdit } from 'react-icons/fa';




function ProfileSettings() {
   const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false)
  return (
    <div>
      <div className='bg-teal-700 h-50 flex justify-center items-center relative'>
 <img
     className="w-50 h-50 rounded-full object-cover absolute -bottom-20"
      src="https://www.pngplay.com/wp-content/uploads/12/User-Avatar-Profile-Clip-Art-Transparent-PNG.png"
        alt=""
       />     
       <p className=' text-teal-300 dark:text-white absolute top-8'>Admin@gmail.com</p>
        </div>
        <div className='flex justify-center items-center mt-20'>
           <Button
           onClick={() => setIsOpen(true)}
                 
                  className='!bg-teal-200 text-teal-700 hover:!bg-teal-600 hover:text-white cursor-pointer hover:ring-2 focus:!ring-white'
                  type="submit"
                >
                  <FiEdit className='me-2' />
                  Edit
                </Button>

                 <Drawer open={isOpen} onClose={handleClose}>
        <DrawerHeader title="Edit Profile" titleIcon={() => <></>} />
        <DrawerItems>
         
         
            <div className="flex h-full flex-col justify-between py-2">
              <div>
                <form className="pb-3 md:hidden">
                  <TextInput type="search" placeholder="Search" required size={32} />
                </form>
               
                     <div className='bg-teal-700 h-50 flex justify-center items-center relative'>
 <img
     className="w-50 h-50 rounded-full object-cover absolute -bottom-20"
      src="https://www.pngplay.com/wp-content/uploads/12/User-Avatar-Profile-Clip-Art-Transparent-PNG.png"
        alt=""
       />     
        <label
                            htmlFor="imagefile"
                            className="absolute -bottom-23  bg-teal-700 p-2 rounded-full text-white cursor-pointer hover:bg-teal-600"
                          >
                            <input type="file" id="imagefile" hidden />
                            <FaEdit size={16} />
                          </label>
       <p className=' text-teal-300 dark:text-white absolute top-8'>Admin@gmail.com</p>
        </div>
                  
                    
                  
                     <div className='mt-20 space-y-5'>
                       <Label className='mb-3'>Change Password</Label>
                      <input className='w-full rounded' type="password" placeholder='New Password' />
                      <input className='w-full rounded'  type="password" placeholder='confirm Password' />
                     </div>
                     <div className='flex my-5  justify-end'>
                      <Button className='!bg-teal-200 me-3 text-teal-700 hover:!bg-teal-600 hover:text-white absolute right-2 cursor-pointer hover:ring-2 focus:!ring-white'>Submit</Button>
                     </div>

                   
                 
              </div>
            </div>
         
        </DrawerItems>
      </Drawer>

                
        </div>

    </div>
  )
}

export default ProfileSettings
