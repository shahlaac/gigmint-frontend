import React, { useState } from 'react';
import ClientHeader from '../Components/ClientHeader';
import { Button } from 'flowbite-react';
import { Link } from 'react-router-dom';
import ClientEditProfile from '../Components/ClientEditProfile';
import PageFooter from '../../Components/PageFooter';
useState



function ClientProfile() {
  return (
    <div>
      <ClientHeader />

     
      <div className="bg-teal-800 py-4 h-40 relative flex flex-col items-center">
        <p className="text-xl text-white font-bold">SHAHLA AC</p>
        <p className="text-xl text-white font-bold mb-10">shahlaac00@gmail.com</p>

        <img
          className="w-32 absolute -bottom-16 rounded-full border-4 border-white"
          src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
          alt="Profile"
        />
      </div>

      
      <div className="mt-20 flex justify-center items-start gap-8">
        
       
        <div className="text-lg font-semibold">
          <p className='text-teal-700 font-bold'>Jobs Posted: <span className="text-teal-700 font-bold">20</span></p>
          
        </div>
      </div>
      <div className='mx-20 text-justify my-10'>
       
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque quaerat aperiam omnis, earum laborum facilis blanditiis, in eaque numquam iure veritatis, molestias vitae at nemo voluptatem necessitatibus pariatur eos doloribus? Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae molestiae ab, molestias doloribus sit hic voluptatibus vitae aperiam itaque culpa iste dolores. Labore eum in placeat quo natus mollitia commodi.</p>
      </div>


      <div class="flex gap-5 justify-end mx-20 ">
   

        <ClientEditProfile/>
           
  

</div> 
<PageFooter/>
    </div>
  );
}

export default ClientProfile;
