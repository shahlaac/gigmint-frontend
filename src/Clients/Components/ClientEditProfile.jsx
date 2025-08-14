import React, { useState } from 'react'
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { FiEdit } from "react-icons/fi";
import { FaEdit } from 'react-icons/fa';




function ClientEditProfile() {
    const [openModal, setOpenModal] = useState(false);

  return (
    <div>
       <Button
       onClick={() => setOpenModal(true)}
      
          className='!bg-teal-700 hover:!bg-teal-600 w-full cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
           <FiEdit className='me-2'/>
          Edit
        </Button>
       
       <Modal className=''  size="4xl"  show={openModal} onClose={() => setOpenModal(false)}>
                       <ModalHeader className='!bg-teal-800'><h1 className='text-white'>Edit Profile</h1></ModalHeader>

                       <ModalBody  className='!bg-white w-full'>
                      
        
     <div className="flex justify-center items-center">
  <div className="relative w-32 h-32">
    <img
      className="w-32 h-32 rounded-full border-4 border-white object-cover"
      src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
      alt="Profile"
    />

    <label
      htmlFor="imagefile"
      className="absolute bottom-4 right-3 bg-teal-700 p-2 rounded-full text-white cursor-pointer hover:bg-teal-600"
    >
      <input type="file" id="imagefile" style={{ display: 'none' }} />
      <FaEdit size={16} />
    </label>
  </div>
</div>
                     

                        <div className=" space-y-5">

                          <input className='w-full rounded border border-teal-700 hover:border-2  focus:ring-teal-700' type="text" placeholder='Full Name' />
                          <input className='w-full rounded border border-teal-700 hover:border-2  focus:ring-teal-700' type="email" placeholder='Email' />
                          <input className='w-full rounded border border-teal-700 hover:border-2  focus:ring-teal-700' type="text" placeholder='phone number' />
                          <textarea className='w-full rounded border border-teal-700 hover:border-2  focus:ring-teal-700' name="" placeholder='About' rows={7} id=""></textarea >
                           
                         </div>
                         <div class="flex gap-5 justify-end my-5 ">
                            
                         
                                 <Button className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-teal-600'>Reset</Button>
                                 <Button className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-teal-600'>Submit</Button>

                                    
                           
                         
                         </div> 
                       </ModalBody>
                       <ModalFooter className='!bg-teal-800'>
                        
                       </ModalFooter>
                     </Modal>
    </div>
  )
}

export default ClientEditProfile
