import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import BidCard from '../Components/BidCard'
import PageFooter from '../../Components/PageFooter'

function FreelancerProposals() {
  return (
    <div>
      <FreelancerHeader/>
      <div>
        <BidCard/>
      </div>
      <PageFooter/>
    </div>
  )
}

export default FreelancerProposals
