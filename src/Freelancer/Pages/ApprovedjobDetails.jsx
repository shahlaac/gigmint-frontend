import { Button } from 'flowbite-react'
import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import {  Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import SubmitWork from '../Components/SubmitWork';


function ApprovedjobDetails() {
      const [openModal, setOpenModal] = useState(false);

  return (
    <div>
           <FreelancerHeader/>
     <div className='my-10 mx-10 space-y-4'>
        
  <img
          src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
          alt="Profile"
          className="w-[50px] h-[50px] rounded-full cursor-pointer"
        />
        <h1>Client Name</h1>
      <h1 className='text-xl text-teal-700 font-bold'>Job title</h1>
      <p> <span className='text-xl text-teal-700 font-bold'>Job Description :</span> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure blanditiis et eaque voluptatum veniam quo mollitia optio adipisci placeat. Ab exercitationem quaerat et. Impedit alias aut est, nihil quia magnam? Lorem ipsum dolor sit amet consectetur, adipisicing elit. At magnam cum voluptatem! Voluptatum eius facilis consectetur est voluptatem enim maiores beatae in corrupti, magnam rerum amet, nihil, temporibus eos perferendis? Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati voluptatum magni libero ab dolores tempora ex modi perferendis corporis? Ad libero dolor repellat rerum possimus aperiam placeat, aspernatur fuga quam. lorem Lorem ipsum, dolor sit amet Lorem ipsum dolor sit amet consectetur adipisicing elit. Et reiciendis maiores tenetur quisquam expedita fuga vel possimus iure quidem repudiandae, vitae a magni corporis cupiditate qui deleniti sunt quam nesciunt. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis maxime reprehenderit ullam eos expedita saepe vitae magni commodi libero est animi non repudiandae, incidunt temporibus perferendis obcaecati odio velit rem. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aperiam in nobis sint at, nisi ullam nulla illum a alias nesciunt ipsam consequatur fuga, facere odit excepturi possimus reprehenderit corporis itaque! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia adipisci atque voluptatibus neque, ipsum dolores laboriosam modi doloremque. Itaque, dicta minima eos ea quia laborum aut exercitationem mollitia corporis pariatur? Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate inventore doloremque doloribus debitis accusantium? Numquam omnis est, laudantium deserunt sunt quasi amet, natus ut alias sed aperiam consectetur magni soluta! Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio ea velit eligendi aliquid, aliquam corrupti vel! Ducimus illum corrupti officia quasi voluptas. Incidunt illo quo, animi reiciendis quidem aut tempore? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto suscipit, pariatur dolorem veritatis, repellat vero assumenda minima reprehenderit unde quidem voluptates. Quaerat atque a quam placeat fuga unde! Tenetur, enim? Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis atque velit optio odit provident quis aliquam fugiat dignissimos? Consequuntur incidunt deserunt commodi saepe ducimus, voluptatum laudantium eaque doloribus recusandae placeat. consectetur adipisicing elit. Distinctio velit similique nostrum quaerat, iure sit quia iste non optio. Labore, aut consequatur dolore deserunt placeat non dignissimos. Saepe, esse placeat! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita aliquid distinctio perspiciatis odio non obcaecati laudantium explicabo cumque corrupti. Velit eveniet unde, maxime amet dignissimos aliquid fugit perspiciatis odit minus.</p>

      <p><span className='text-xl text-teal-700 font-bold'>Duration : </span>  5 days</p>
      <p><span className='text-xl text-teal-700 font-bold'>Bid Amount : </span>  6000/-</p>


     </div>
     <div className='flex justify-between mx-10 items-center'>
     <p className="text-sm text-gray-700 italic">
</p>
<div className='mb-10'>
    <Button onClick={() => setOpenModal(true)} className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>Submit Work</Button>
</div>     </div>

<Modal dismissible className='rounded shadow-lg'  size='xl' show={openModal} onClose={() => setOpenModal(false)}>
        <ModalBody className='rounded shadow-lg !bg-teal-100'>
          <SubmitWork/>
        </ModalBody>
        
      </Modal>
      
    </div>
  )
}

export default ApprovedjobDetails
