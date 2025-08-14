import { Button } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function PaymentSuccess() {
  return (
    <div>
         <div className="flex flex-col items-center justify-center h-screen bg-green-50 px-4">
      <img
      width={'500px'}
        src="/src/assets/success-unscreen.gif"
        alt="Success Animation"
        className="w-40 h-40 mb-6"
      />
      <h1 className="text-3xl font-bold text-green-700 mb-2">Payment Successful!</h1>
      <p className="text-green-600 text-center mb-6">
        Thank you! Your payment was processed successfully.
      </p>
      <Link to={'/view-payments'}>
      <Button className="!bg-green-600 hover:!bg-green-700 transition-all">
        Go to Payments
      </Button></Link>
    </div>
      
    </div>
  )
}

export default PaymentSuccess
