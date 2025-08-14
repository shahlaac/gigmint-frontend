import React from 'react'
import { Card } from "flowbite-react";

function PaymentCard() {
  return (
    <div>
     <div className="max-w-4xl mx-auto my-4">
      <Card className="!bg-teal-700/10">
        
        {/* Freelancer Info */}
       <div className=' flex  justify-between items-center p-6'>
         <div className="space-y-2">
           <img
            src="https://cdn-icons-png.flaticon.com/512/219/219983.png"
            alt="Freelancer"
            className="w-16 h-16 rounded-full border-2 border-teal-700 "
          />
          <p className="text-teal-700 font-semibold">Freelancer Name: <span className="font-normal">Ayyoob</span></p>
          <p className="text-teal-700 font-semibold">Job Title: <span className="font-normal">Web Development</span></p>
        </div>

        {/* Payment Info */}
        <div className="space-y-2">
          <p className="text-teal-700 font-semibold">Bid Amount: <span className="font-normal">$20</span></p>
          <p className="text-teal-700 font-semibold">Tip: <span className="font-normal">$2</span></p>
          <p className="text-teal-700 font-semibold">Total: <span className="font-bold">$22</span></p>
        </div>

        {/* Optional Avatar */}
        <div>
          <img width={'100px'} src="https://freesvg.org/img/Merlin2525_Paid_Business_Stamp_1.png" alt="" />
         
        </div>
       </div>
        
      </Card>
    </div>
    </div>
  )
}

export default PaymentCard
