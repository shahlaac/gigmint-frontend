import { Button, Card } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function EarningsCard() {
  return (
    <div >
     <div className='flex justify-around'>
       <Card href="#" className="mx-15 max-w-lg !bg-teal-700/10 border-none shadow-lg my-10 relative">
        <div className=' space-y-5'>
          
          
            <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
            <p><span className='text-xl text-teal-700 font-bold'>Client Name : </span>Jhon Doe</p>

          
          <p><span className='text-xl text-teal-700 font-bold'>Bid Amount : </span>$20</p>
          <h5 className="text-xl font-bold tracking-tight text-teal-700">
            Job Tiltle : Data Entry
          </h5>
          <div className='flex gap-5 items-center'>
            <p><span className='text-xl text-teal-700 font-bold'>Payment Status : </span></p>
            <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />

          </div>






        </div>





      </Card>
      <Card href="#" className="mx-15 max-w-lg !bg-teal-700/10 border-none shadow-lg my-10 relative">
        <div className=' space-y-5'>
          
          
            <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
            <p><span className='text-xl text-teal-700 font-bold'>Client Name : </span>Jhon Doe</p>

          
          <p><span className='text-xl text-teal-700 font-bold'>Bid Amount : </span>$20</p>
          <h5 className="text-xl font-bold tracking-tight text-teal-700">
            Job Tiltle : Data Entry
          </h5>
          <div className='flex gap-5 items-center'>
            <p><span className='text-xl text-teal-700 font-bold'>Payment Status : </span></p>
            <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />

          </div>






        </div>





      </Card>
      <Card href="#" className="mx-15 max-w-lg !bg-teal-700/10 border-none shadow-lg my-10 relative">
        <div className=' space-y-5'>
          
          
            <img width={'100px'} src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
            <p><span className='text-xl text-teal-700 font-bold'>Client Name : </span>Jhon Doe</p>

          
          <p><span className='text-xl text-teal-700 font-bold'>Bid Amount : </span>$20</p>
          <h5 className="text-xl font-bold tracking-tight text-teal-700">
            Job Tiltle : Data Entry
          </h5>
          <div className='flex gap-5 items-center'>
            <p><span className='text-xl text-teal-700 font-bold'>Payment Status : </span></p>
            <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />

          </div>






        </div>





      </Card>


     </div>

     <div className='text-center text-red-500 text-xl font-bold'>
      <p>Total Earnings : $123</p>
     </div>
     <div className='flex items-center justify-center my-10'>
      <Button className='!bg-teal-700   hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>Withdraw Earnings</Button>
     </div>
      
    </div>
  )
}

export default EarningsCard
