import { Button, Card } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function RecievedBidCard() {
  return (
    <div>
     <div className='my-10 space-y-5'>
      <div className='flex justify-around'>
         <Card href="#" className="mx-10 min-w-2xl !bg-teal-700/10 ">
      <div className='flex gap-5 justify-evenly items-center'>
         <div>
         <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
       </div>
     <div>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
        Bid Amount
      </h5>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
       Estimated Duration
      </h5>
      
     </div>
     <div>
      <Link to={'/view-bid-details/:id'}>
      <Button className='!bg-teal-700 w-full hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Bid</Button>
      
      </Link>
      </div>
      </div>
    </Card>
     <Card href="#" className="mx-10 min-w-2xl !bg-teal-700/10 ">
      <div className='flex gap-5 justify-evenly items-center'>
         <div>
         <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
       </div>
     <div>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
        Bid Amount
      </h5>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
       Estimated Duration
      </h5>
      
     </div>
     <div><Button className='!bg-teal-700 w-full hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Bid</Button></div>
      </div>
    </Card>
      </div>

       <div className='flex justify-around'>
         <Card href="#" className="mx-10 min-w-2xl !bg-teal-700/10 ">
      <div className='flex gap-5 justify-evenly items-center'>
         <div>
         <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
       </div>
     <div>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
        Bid Amount
      </h5>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
       Estimated Duration
      </h5>
      
     </div>
     <div><Button className='!bg-teal-700 w-full hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Bid</Button></div>
      </div>
    </Card>
     <Card href="#" className="mx-10 min-w-2xl !bg-teal-700/10 ">
      <div className='flex gap-5 justify-evenly items-center'>
         <div>
         <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
       </div>
     <div>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
        Bid Amount
      </h5>
       <h5 className="text-xl font-bold tracking-tight text-gray-900 ">
       Estimated Duration
      </h5>
      
     </div>
     <div><Button className='!bg-teal-700 w-full hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View Bid</Button></div>
      </div>
    </Card>
      </div>
    </div>
    </div>
  )
}

export default RecievedBidCard
