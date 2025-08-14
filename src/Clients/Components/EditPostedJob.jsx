import React, { useState } from 'react';
import { Button, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";

function EditPostedJob() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div>
      <Button
        onClick={() => setOpenModal(true)}
        className='!bg-teal-700 hover:!bg-teal-600 w-full cursor-pointer hover:ring-2 focus:!ring-white'
        type="button"
      >
        Edit
      </Button>

      <Modal
        size="4xl"
        show={openModal}
        onClose={() => setOpenModal(false)}
        popup
        className="rounded-xl"
      >
        <ModalHeader className='!bg-teal-600 text-white px-6 py-4 rounded-t-xl'>
          Edit Job
        </ModalHeader>
        <ModalBody className='!bg-teal-100 px-6 py-6 max-h-[80vh] overflow-y-auto'>
          <form className="flex flex-col gap-5">
            <div>
              <Label htmlFor="title" value="Job Title" className="text-teal-700" />
              <input
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600'
                id="title"
                type="text"
                placeholder='Job Title'
              />
            </div>

            <div>
              <Label htmlFor="description" value="Job Description" className="text-teal-700" />
              <textarea
                rows={5}
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600'
                id="description"
                placeholder="Explain Your Project"
              ></textarea>
            </div>

            <div>
              <Label htmlFor="budget" value="Budget (₹)" className="text-teal-700" />
              <input
                placeholder='Budget'
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600'
                id="budget"
                type="number"
              />
            </div>

            <div>
              <Label htmlFor="deadline" value="Deadline" className="text-teal-700" />
              <input
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600'
                id="deadline"
                type="date"
              />
            </div>

            <div>
              <Label htmlFor="jobType" value="Job Type" className="text-teal-700" />
              <select
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600 bg-white'
                id="jobType"
              >
                <option value="">Select type</option>
                <option value="hourly">Hourly</option>
                <option value="fixed">Fixed Price</option>
              </select>
            </div>

            <div>
              <Label htmlFor="category" value="Category" className="text-teal-700" />
              <select
                className='w-full rounded focus:!border-teal-700 focus:!ring-teal-600 bg-white'
                id="category"
              >
                <option value="">Select category</option>
                <option value="development">Development</option>
                <option value="design">Design</option>
                <option value="writing">Writing</option>
                <option value="marketing">Marketing</option>
              </select>
            </div>

            <div className='text-gray-600 italic'>
              <p>💡 Note: Uploading your previous projects or portfolio will significantly improve your chances of getting hired for this job.</p>
            </div>
          </form>
        </ModalBody>

        <ModalFooter className="!bg-teal-100 px-6 py-4 rounded-b-xl">
          <Button  className="!bg-teal-700 hover:!bg-teal-600 cursor-pointer  focus:ring-2  focus:!ring-white focus:border-white ">Save</Button>
          <Button className='!bg-teal-500 hover:!bg-teal-600 cursor-pointer focus:ring-2  focus:!ring-white focus:border-white ' onClick={() => setOpenModal(false)}>Cancel</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default EditPostedJob;
