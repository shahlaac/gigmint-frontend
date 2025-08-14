import React, { useEffect, useState } from 'react'
import ClientHeader from '../Components/ClientHeader'
import { Button } from 'flowbite-react'
import { Link, useParams } from 'react-router-dom'
import EditPostedJob from '../Components/EditPostedJob'
import PageFooter from '../../Components/PageFooter'
import { clientGetAJobAPI } from '../../../services/allAPIs'




function ClientJobDeatails() {
   const {id} = useParams()
    console.log(id);
    const token = sessionStorage.getItem("token")
    const [jobDetails,setJobDetails] = useState({})

     const clientGetAJob = async(id)=>{
      console.log("get a job");

      const reqHeader = {
        Authorization : `Bearer ${token}`
      }
      
      try {
        const result = await clientGetAJobAPI(id,reqHeader)
        console.log(result);
        setJobDetails(result.data)
       
        
        
      } catch (error) {
        console.log("Error" ,error);
        
        
      }

    }
    useEffect(()=>{
      if(token){
        clientGetAJob(id)
      }
    },[token])

console.log(jobDetails);

  return (
    <div>
     <ClientHeader/>

     <div className='my-20'>
       <div className='my-10 mx-10 space-y-4'>
      <h1 className='text-2xl text-center text-teal-700 font-bold'>{jobDetails.title}</h1>
      <p><span className=' text-teal-700 font-bold'>Job Description : </span>{jobDetails.description}</p>
      
      <p><span className='text-xl text-teal-700 font-bold'>Skills required : </span>  {jobDetails.skills}</p>
      <p><span className='text-xl text-teal-700 font-bold'>Duration : </span>{jobDetails.duration}</p>
      <p><span className='text-xl text-teal-700 font-bold'>Budget : </span>  {jobDetails.budget}</p>


     </div>
     <div className='flex justify-between mx-10 items-center'>
     <p className="text-sm text-gray-700 italic">
  💡 Note: Uploading your previous projects or portfolio will significantly improve your chances of getting hired for this job.
</p>

     
  <div class="flex gap-5 justify-end ">
    <EditPostedJob/>
  

        <Link to={'/Recieved-bids'}>
         <Button
         
          className='!bg-teal-700 hover:!bg-teal-600 w-full cursor-pointer hover:ring-2 focus:!ring-white'
          type="submit"
        >
          Bids
        </Button>

        </Link>
           
  

</div>  

   </div>
     </div>
     <PageFooter/>
    
    </div>
  )
}

export default ClientJobDeatails
