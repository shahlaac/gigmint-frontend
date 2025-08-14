import React, { useEffect } from 'react'
import ClientHeader from '../Components/ClientHeader'
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'
import PageFooter from '../../Components/PageFooter'
import { useParams } from 'react-router-dom'
import { clientGetAFreelancerAPI } from '../../../services/allAPIs'
import { useState } from 'react'
useParams

function ViewFreelancer() {
  const {id} = useParams()
    console.log(id);
    const token = sessionStorage.getItem("token")
    console.log(token);
    const [freelancer,setFreelancer] = useState({})
    const [freelancercredentials,setFreelancerCredentials] = useState({})
    

    const getAFreelancer = async(id)=>{
      console.log("get a freelancer");
       const reqHeader = {
        Authorization : `Bearer ${token}`
      }
      console.log(token);
      
      try{
        const result = await clientGetAFreelancerAPI(id,reqHeader)
        console.log(result);
        setFreelancer(result.data[0])
        setFreelancerCredentials(result.data[0].userId)

        
      }catch (error) {
        console.log("Error" ,error);
        
        
      }

      
    }
    useEffect(()=>{
      if(token){
        getAFreelancer(id)
      }
    },[token])
    console.log(freelancer);
    
  return (
    <div>
      <ClientHeader/>
      <div className='my-10'>
      <div className="bg-teal-800 py-4 h-40 relative flex flex-col items-center">
       
        <p className="text-xl text-white font-bold">{freelancercredentials.username}</p>
        <p className="text-xl text-white font-bold mb-10">{freelancercredentials.email}</p>

        <img
          className="w-32 absolute -bottom-16 rounded-full border-4 border-white"
          src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png"
          alt="Profile"
        />
      </div>

      
      <div className="mt-20 flex justify-center items-start gap-8">
        
       
        <div className="text-lg font-semibold">
          <p className='text-teal-700 font-bold'> <span className="text-teal-700 font-bold">{freelancer.tag}</span></p>
          
        </div>
      </div>
      <div className='mx-20 text-justify my-10'>
       
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque quaerat aperiam omnis, earum laborum facilis blanditiis, in eaque numquam iure veritatis, molestias vitae at nemo voluptatem necessitatibus pariatur eos doloribus? Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae molestiae ab, molestias doloribus sit hic voluptatibus vitae aperiam itaque culpa iste dolores. Labore eum in placeat quo natus mollitia commodi.</p>
      </div>


      <div class="flex justify-evenly shadow bg-teal-700/10 gap-10 p-5 mx-20 ">
       <div className='bg-teal-700/20 rounded p-5 w-[50%] space-y-5'>
         <div className=''>
          <p className='text-xl font-bold text-teal-700'>Skills</p>
          {
            freelancer?.skills?.length >0 ? freelancer.skills.map(item => 
                <div className='space-x-4'>
              <button className='bg-teal-700/30 p-2 rounded '>{item} </button>
           
            </div>
            ):"no skills"
          }
        </div>
         <div className=''>
          <p className='text-xl font-bold text-teal-700'>Experience</p>
          <p>Company Name : {freelancer?.experience?.company} </p>
          <p>from : {freelancer?.experience?.from} </p>
          <p>to :  {freelancer?.experience?.to}</p>

        </div>
         <div className=''>
          <p className='text-xl font-bold text-teal-700'>Education</p>
          <p>University : {freelancer?.education?.university} </p>
          <p>Stream : {freelancer?.education?.stream}</p>
        </div>
       </div>
       <div className='bg-teal-700/20 rounded p-5 w-[50%] space-y-5'>
        <div>
          <p className='text-xl text-teal-700 font-bold'>
            Portfolio 
          </p>
          <p>{freelancer?.portfolio}</p>

        </div>
                <div>
          <p className='text-xl text-teal-700 font-bold'>
           Social media Links
          </p>
          <div className='flex gap-4 my-4'>
            <FaLinkedin className='text-teal-700 cursor-pointer hover:text-teal-500'/>
          <FaGithub className='text-teal-700 cursor-pointer hover:text-teal-500'/>
          <FaTwitter className='text-teal-700 cursor-pointer hover:text-teal-500'/>

          
          </div>

        </div>
       </div>
   

      

</div> 
 <div className='flex justify-center items-center my-10'>
        <div className="bg-white shadow-md rounded-2xl p-4 w-full max-w-md">
  <h3 className="text-teal-700 font-semibold text-lg">John Doe</h3>
  <p className="text-gray-700 mt-2 line-clamp-3">
    Shahla did an amazing job with our React project. Very professional, responsive, and delivered ahead of time!
  </p>
  <p className="text-sm text-teal-500 mt-1">⭐ 4.8 / 5</p>

  <a
    href="/ViewFreelancerReviews/:id"
    className="mt-4 inline-block text-sm text-teal-600 underline hover:text-teal-800"
  >
    View All Reviews
  </a>
</div>
    </div>


     </div>
     <PageFooter/>
    </div>
  )
}

export default ViewFreelancer
