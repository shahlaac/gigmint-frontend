import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import FreelancerJobCard from '../Components/FreelancerJobCard'
import { Link } from 'react-router-dom';
import { Button } from 'flowbite-react';
import { Pagination } from "flowbite-react";
import { useState } from "react";
import PageFooter from '../../Components/PageFooter';


function FindWork() {
   const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => setCurrentPage(page);
  const jobs = [
  { id: 1, title: 'Web Developer', description: 'Build a website', bid: 5000 },
  { id: 2, title: 'App Designer', description: 'Design a mobile app', bid: 6000 },
];
  return (
    <div>
     <FreelancerHeader/>

     <div className='my-10 mx-10'>
      
    
      <FreelancerJobCard jobs = {jobs}/>
    

     </div>
      <div className="flex  overflow-x-auto sm:justify-center">
      <Pagination currentPage={currentPage} totalPages={100} onPageChange={onPageChange} />
    </div>
    <PageFooter/>
    </div>
  )
}

export default FindWork
