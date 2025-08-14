import React from 'react'
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { useState } from "react";
import { FaStar } from 'react-icons/fa';



function ReviewForm() {
  const [openModal, setOpenModal] = useState(false);
   function onCloseModal() {
    setOpenModal(false);
   
  }
    const [rating, setRating] = useState(0);


  return (
    
    <div>
       <Button
       onClick={() => setOpenModal(true)}
         
          className='!bg-teal-700 hover:!bg-teal-600  cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
         Review
        </Button>
       <div className='!bg-teal-600'>
         <Modal dismissible className='' show={openModal} size="md" onClose={onCloseModal} popup>
        <ModalHeader  className='!bg-teal-50 '/>
        <ModalBody className='!bg-teal-50 rounded'>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 text-center dark:text-teal-500">Review Freelancer</h3>
            <div>
              <div className="mb-2 block flex justify-center items-center">

                 <img
          src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
          alt="Profile"
          className="w-[50px] h-[50px] rounded-full cursor-pointer"
        />
               
              </div>
              <textarea className='w-full rounded border !outline-teal-600 focus:ring-teal-600 bg-teal-50  ' name="" rows={7} placeholder='Write Your Comment Here...' id=""></textarea>

               <div className="flex mb-4 justify-center">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            onClick={() => setRating(i + 1)}
            className={`cursor-pointer text-2xl ${
              i < rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
             
            </div>
          
            
            <div className="w-full flex justify-center items-center">
              <Button className='!bg-teal-700 hover:!bg-teal-600  cursor-pointer hover:ring-2 focus:!ring-white'>Send</Button>
            </div>
           
          </div>
        </ModalBody>
      </Modal>
       </div>

    </div>
  )
}

export default ReviewForm
