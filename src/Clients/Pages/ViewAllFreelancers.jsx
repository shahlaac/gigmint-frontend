import React, { useEffect, useState } from 'react'
import ClientHeader from '../Components/ClientHeader'
import { Link } from 'react-router-dom'
import { Pagination } from "flowbite-react";
import PageFooter from '../../Components/PageFooter';
import { clientGetAllFreelancersAPI } from '../../../services/allAPIs';


function ViewAllFreelancers() {
     const [currentPage, setCurrentPage] = useState(1);
      
        const onPageChange = (page) => setCurrentPage(page);
        const token = sessionStorage.getItem("token")
        const [allFreelancers,setAllFreelancers] = useState([])
        //get all users
const getAllFreelancers = async(token)=>{
   const reqHeader = {
       Authorization : `Bearer ${token}`
    }
    try{
      const result = await clientGetAllFreelancersAPI(reqHeader)
      console.log(result);
      setAllFreelancers(result.data)
      
      
    }catch(err){
      console.log("err"+err);
      
    }
    

}
useEffect(()=>{
  if(token){
    getAllFreelancers(token)
  }
},[])
console.log(allFreelancers);

  return (
    <div>
        <ClientHeader/>
        <div className='my-10'>
             <div className="p-6">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">All Freelancers</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        
    {
      allFreelancers.length > 0 ? allFreelancers.map(item => 
          <Link to={`/view-freelancer/${item._id}`}>
        <div className="bg-white shadow-md rounded-xl p-5 border border-teal-100 hover:shadow-lg transition">
          <div className="flex items-center space-x-4">
            <img
              src={item.photo ? item.photo : "https://pnghq.com/wp-content/uploads/my-account-icons-png-no-background.png"}
              alt="Aisha Khan"
              className="w-16 h-16 rounded-full object-cover border-2 border-teal-600"
            />
            <div>
              <h3 className="text-lg font-semibold text-teal-700">{item.userId.username}</h3>
              <p className="text-sm text-gray-500">{item.tag}</p>
              {/* <p className="text-sm text-gray-400">Bangalore, India</p> */}
            </div>
          </div>
          <div className="mt-4 text-right">
           <Link to={`/client-message/${item._id}`}> <button className="px-4 py-2 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700 transition">
              Message
            </button></Link>
          </div>
        </div></Link>

      ) :"No freelancers"
    }
       
        {/* <div className="bg-white shadow-md rounded-xl p-5 border border-teal-100 hover:shadow-lg transition">
          <div className="flex items-center space-x-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Rahul Verma"
              className="w-16 h-16 rounded-full object-cover border-2 border-teal-600"
            />
            <div>
              <h3 className="text-lg font-semibold text-teal-700">Ayyoob</h3>
              <p className="text-sm text-gray-500">UI/UX Designer</p>
              <p className="text-sm text-gray-400">Delhi, India</p>
            </div>
          </div>
          <div className="mt-4 text-right">
            <button className="px-4 py-2 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700 transition">
              Message
            </button>
          </div>
        </div>

      
        <div className="bg-white shadow-md rounded-xl p-5 border border-teal-100 hover:shadow-lg transition">
          <div className="flex items-center space-x-4">
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="Neha Patel"
              className="w-16 h-16 rounded-full object-cover border-2 border-teal-600"
            />
            <div>
              <h3 className="text-lg font-semibold text-teal-700">Sara</h3>
              <p className="text-sm text-gray-500">Content Writer</p>
              <p className="text-sm text-gray-400">Mumbai, India</p>
            </div>
          </div>
          <div className="mt-4 text-right">
            <button className="px-4 py-2 text-sm bg-teal-600 text-white rounded-md hover:bg-teal-700 transition">
              Message
            </button>
          </div>
        </div> */}

        
      </div>
    </div>
        </div>
       <div className="flex  overflow-x-auto sm:justify-center">
                  <Pagination currentPage={currentPage} totalPages={100} onPageChange={onPageChange} />
                </div>
                <PageFooter/>
    </div>
  )
}

export default ViewAllFreelancers
