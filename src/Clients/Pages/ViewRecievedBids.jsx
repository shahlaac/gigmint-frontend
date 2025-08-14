import React, { useState } from 'react'
import ClientHeader from '../Components/ClientHeader'
import RecievedBidCard from '../Components/RecievedBidCard'
import { Pagination } from "flowbite-react";
import PageFooter from '../../Components/PageFooter';


function ViewRecievedBids() {
   const [currentPage, setCurrentPage] = useState(1);
    
      const onPageChange = (page) => setCurrentPage(page);
  return (
    <div>
      <ClientHeader/>

      <div>
        <RecievedBidCard/>
      </div>
       <div className="flex  overflow-x-auto sm:justify-center">
            <Pagination currentPage={currentPage} totalPages={100} onPageChange={onPageChange} />
          </div>
          <PageFooter/>
    </div>
  )
}

export default ViewRecievedBids
