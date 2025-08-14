import React from 'react'
import { Modal } from "flowbite-react";

import { Button, Checkbox, Label, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { useState } from "react";

function BidForm() {
  const [openModal, setOpenModal] = useState(false);
  const [email, setEmail] = useState("");

  function onCloseModal() {
    setOpenModal(false);
    setEmail("");
  }
  return (
    <div className='my-10'>
      <Button className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white' onClick={() => setOpenModal(true)}>Apply Now</Button>
      <Modal  show={openModal} size="4xl" className='!bg-teal-700/10' onClose={onCloseModal} popup>
        <ModalHeader className='!bg-teal-600' />
        <ModalBody className='w-full !bg-teal-900'>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-center   text-white">Place a Bid</h3>
            <div>
              <div className="mb-2 block">
                <Label >Bid Amount</Label>
              </div>
              <input 
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                id="amount"
                placeholder="Rs . 4000/-"
                value={email}
                type='number'
                required
              />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Estimated Duration</Label>
              </div>
              <input
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                id="time" type="text" placeholder='eg : 5 days' required />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Set a Portfolio</Label>
              </div>
              <div className="mb-2 block">
                <Label htmlFor="password">Project Name</Label>
              </div>
              <input
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                id="" type="text" placeholder='Project Name'  />
                <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Project Description</Label>
              </div>
              <textarea rows={7}
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                name=""  placeholder="Explain Your Project" id=""></textarea>
            </div>
            </div>
            <div className="mb-2 block">
                <Label htmlFor="password">Project Name</Label>
              </div>
              <input
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                id="" type="text" placeholder='Link to your past works'  />
             <div>
              <Label htmlFor="password">Upload Attachment (if Any)</Label>

            <label  htmlFor="fileUpload" >
              <input type="file"  id="fileUpload" style={{ display: 'none' }} />
              <img className='w-[50px]' src="https://icons.veryicon.com/png/o/miscellaneous/interface-flat-multicolor/attachment-7.png" alt="" />
            </label>
           
              <div className="mb-2 block">
                <Label htmlFor="password">Cover Letter</Label>
              </div>
              <textarea rows={7}
              className='w-full rounded ring-2 !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                name=""  placeholder="Explain why you're the best fit for this job" id=""></textarea>
            </div>
                
            <div className="w-full">
              <Button className='!bg-teal-700 w-full hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white' >Place Bid</Button>
            </div>
           
          </div>
        </ModalBody>
      </Modal>
    </div>
  )
}

export default BidForm
