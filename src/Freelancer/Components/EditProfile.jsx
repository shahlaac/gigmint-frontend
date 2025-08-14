import React, { useState } from 'react';
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { FiEdit } from 'react-icons/fi';
import { FaEdit, FaTimes } from 'react-icons/fa';

function EditProfile() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div>
      <Button
        onClick={() => setOpenModal(true)}
        className='!bg-teal-200 text-teal-700 hover:!bg-teal-600 hover:text-white absolute right-2 cursor-pointer hover:ring-2 focus:!ring-white'
        type="submit"
      >
        <FiEdit className='me-2' />
        Edit
      </Button>

      <Modal
        size='max-w-4xl'
        dismissible
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <div className="bg-teal-100 rounded-lg">
          <ModalHeader className='!text-teal-700'>Edit Profile</ModalHeader>
          <ModalBody>
            <form className="space-y-6">
       
              <div className="flex flex-col md:flex-row items-center gap-6">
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
                    <input type="file" id="imagefile" hidden />
                    <FaEdit size={16} />
                  </label>
                </div>

                <div className="w-full space-y-4">
                  <input
                    className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                    type="text"
                    placeholder="Full Name"
                  />
                  <input
                    className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                    type="text"
                    placeholder="Tagline"
                  />
                </div>
              </div>

              
              <div>
                <label className="block mb-2 text-teal-800 font-medium">Skills</label>
                <div className="flex flex-wrap gap-2">
                  {['React', 'HTML', 'CSS', 'Bootstrap'].map((skill, index) => (
                    <div key={index} className="flex items-center bg-teal-200 text-teal-800 px-3 py-1 rounded-full">
                      {skill}
                      <FaTimes className="ml-2 cursor-pointer hover:text-red-600" />
                    </div>
                  ))}
                  
                </div>
                     <input type="text" placeholder="Add new skill..."className="mb-2 w-full rounded-lg border mt-2 border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
 />
              </div>

             
              <div>
                <label className="block mb-2 text-teal-800 font-medium">Education</label>
                <input
                  type="text"
                  placeholder="University Name"
                  className="mb-2 w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="Stream / Degree"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
              </div>

          
              <div>
                <label className="block mb-2 text-teal-800 font-medium">Experience</label>
                <input
                  type="text"
                  placeholder="Company Name"
                  className="mb-2 w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="Years of Experience"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
              </div>

              
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Portfolio Link"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="LinkedIn"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="GitHub"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="Twitter"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
              </div>
              <div>
                <label className="block mb-2 text-teal-800 font-medium">Experience</label>
                 <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Password"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                <input
                  type="text"
                  placeholder="Confirm Password"
                  className="w-full rounded-lg border border-teal-300 focus:ring-2 focus:ring-teal-600 p-2"
                />
                
              </div>

              </div>
            </form>
          </ModalBody>

          <ModalFooter>
            <Button
              className="!bg-teal-600 hover:!bg-teal-700 text-white"
              
            >
              Save Changes
            </Button>
            <Button
              color="alternative"
              onClick={() => setOpenModal(false)}
            >
              Cancel
            </Button>
          </ModalFooter>
        </div>
      </Modal>
    </div>
  );
}

export default EditProfile;
