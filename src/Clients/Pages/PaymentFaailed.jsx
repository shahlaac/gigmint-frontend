import { Button } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function PaymentFaailed() {
  return (
    <div>
       <div className="flex flex-col items-center justify-center h-screen bg-red-50 px-4">
      <img
        src="/src/assets/failed-unscreen.gif"
        alt="Failed Animation"
        className="w-40 h-40 mb-6"
      />
      <h1 className="text-3xl font-bold text-red-700 mb-2">Payment Failed!</h1>
      <p className="text-red-600 text-center mb-6">
        Oops! Something went wrong while processing your payment.
      </p>
     <Link to={'/payment-form'}>
      <Button className="!bg-red-600 hover:!bg-red-700 transition-all">
        Try Again
      </Button></Link>
    </div>
    </div>
  )
}

export default PaymentFaailed
