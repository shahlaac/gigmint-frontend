import { Button, Card } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'
import ClientHeader from '../Components/ClientHeader'
import PageFooter from '../../Components/PageFooter'



function HiredFreelancers() {
  return (
    <div>
       <div>
        <ClientHeader/>
           
             <Card href="#" className="mx-15 !bg-teal-700/10 border-none shadow-lg my-10 relative">
           <h5 className="text-2xl font-bold tracking-tight text-teal-700">
             Freelancer NAme
           </h5>
            <h5 className="text-2xl font-bold tracking-tight text-teal-700">
             Job Title
           </h5>
           <p className="font-normal ">
             cover letter : 
             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Earum repellat odio neque veritatis, alias ratione quidem deleniti autem nam, perferendis facilis et corrupti minima accusantium dolore. Obcaecati magni est numquam?
           </p>
           <div className='flex gap-5 text-gray-600'>
            
           
     
            
           
           </div>
           <div className='absolute  right-0  bottom-0 p-5'>
     <Link to={`/HiredFreelancerDetails/:id`}>    
     
          <Button  className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>View</Button>
     </Link>   
         
        </div>
         </Card>
       </div>
       <PageFooter/>
      
    </div>
  )
}

export default HiredFreelancers
