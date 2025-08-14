import React from 'react'
import ClientHeader from '../Components/ClientHeader'
import PaymentCard from '../Components/PaymentCard'
import PageFooter from '../../Components/PageFooter'


function ViewPayments() {
  return (
    <div>
     <ClientHeader/>
     <PaymentCard/>
     <PageFooter/>
    </div>
  )
}

export default ViewPayments
