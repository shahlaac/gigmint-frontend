import React, { useEffect, useState } from 'react'
import ClientHeader from '../Components/ClientHeader'
import PostedJobCard from '../Components/PostedJobCard'
import { FaCirclePlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { Pagination } from "flowbite-react";
import PageFooter from '../../Components/PageFooter';
import { clientGetAllJobsAPI } from '../../../services/allAPIs';





function ClientPostJob() {
  const [currentPage, setCurrentPage] = useState(1);
  
    const onPageChange = (page) => setCurrentPage(page);
  const token = sessionStorage.getItem("token")
    const [allJobs,setAllJobs] = useState([])


//get jobs
const clientGetAllJobs = async (token) => {

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }
    try {
      const result = await clientGetAllJobsAPI(reqHeader)
      console.log(result);
      console.log(result.data);
      setAllJobs(result.data)
      


    } catch (error) {
      console.log(error);


    }

  }
  useEffect(() => {
    if (token) {
      clientGetAllJobs(token)
    }
  }, [])


  return (
    <div>
     <ClientHeader/>
    <div class="flex mx-15 my-10">
     
  <Link to={'/jobPost-form'}>
  <div class="w-full flex gap-5 justify-end border p-2 rounded items-center border-teal-600 text-teal-600 hover:bg-teal-100 hover:border-2 focus:outline-none focus:border-teal-700 cursor-pointer transition duration-300">
 
  <FaCirclePlus/>
  <p>Add a Job</p>
 
 
 </div>
 </Link>
</div>


    <div className='w-full'>
       <PostedJobCard allJobs = {allJobs}/>
    </div>

     <div className="flex  overflow-x-auto sm:justify-center">
          <Pagination currentPage={currentPage} totalPages={100} onPageChange={onPageChange} />
        </div>
        <PageFooter/>
    </div>
  )
}

export default ClientPostJob
