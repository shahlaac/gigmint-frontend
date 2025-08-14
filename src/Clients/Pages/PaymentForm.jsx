import React from 'react'
import ClientHeader from '../Components/ClientHeader'
import { Label, TextInput, Button } from 'flowbite-react';
import { Link } from 'react-router-dom';
import PageFooter from '../../Components/PageFooter';


function PaymentForm() {
  return (
    <div>
     <ClientHeader/>
     <div className="bg-teal-700/10 p-8 max-w-3xl mx-auto rounded-2xl shadow-lg my-10">
      <h2 className="text-2xl font-bold text-teal-700 mb-6 text-center">Payment Details</h2>

      
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="jobTitle" className="block text-teal-700 font-semibold mb-1">Job Title</label>
          <input
           
            type="text"
           placeholder='Job Title'
            
            className="w-full bg-white text-teal-700 font-medium border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label htmlFor="freelancerName" className="block text-teal-700 font-semibold mb-1">Freelancer Name</label>
          <input
           
            type="text"
           placeholder='Freelancer Name'
            
            className="w-full bg-white text-teal-700 font-medium border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label htmlFor="bidAmount" className="block text-teal-700 font-semibold mb-1">Bid Amount</label>
          <input
            
            type="text"
           placeholder='Bid Amount'
            
            className="w-full bg-white text-teal-700 font-medium border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label htmlFor="tip" className="block text-teal-700 font-semibold mb-1">Tip</label>
          <input
           
            type="number"
            placeholder="Tip"
            className="w-full text-teal-700 border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label htmlFor="totalAmount" className="block text-teal-700 font-semibold mb-1">Total Amount</label>
          <input
           
            type="text"
            placeholder="Total Amount"
            
            className="w-full bg-white text-teal-700 font-bold border border-teal-300 rounded-lg p-2"
          />
        </div>
      </div>

   
      <div className="space-y-4 mb-6">
        <div>
          <label htmlFor="nameOnCard" className="block text-teal-700 font-semibold mb-1">Name on Card</label>
          <input
           
            type="text"
            placeholder="Your Name"
            className="w-full text-teal-700 border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div>
          <label htmlFor="cardNumber" className="block text-teal-700 font-semibold mb-1">Card Number</label>
          <input
            id="cardNumber"
            type="text"
            placeholder="Card Number"
            className="w-full text-teal-700 border border-teal-300 rounded-lg p-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiry" className="block text-teal-700 font-semibold mb-1">Expiry Date</label>
            <input
              id="expiry"
              type="text"
              placeholder="expiry"
              className="w-full text-teal-700 border border-teal-300 rounded-lg p-2"
            />
          </div>
          <div>
            <label htmlFor="cvv" className="block text-teal-700 font-semibold mb-1">CVV</label>
            <input
              id="cvv"
              type="password"
              placeholder="cvv"
              className="w-full text-teal-700 border border-teal-300 rounded-lg p-2"
            />
          </div>
        </div>
      </div>

   
       <div className='flex  gap-5'>
       <Link to={'/HiredFreelancerDetails/:id'}> <button
        type="submit"
        className="w-full  bg-teal-700 hover:bg-teal-600 p-2 text-white font-semibold py-2 rounded-lg"
      >
        Cancel
      </button></Link>
    <Link to={''}>  <button
        type="submit"
        className="w-full bg-teal-700 hover:bg-teal-600 text-white p-2 font-semibold py-2 rounded-lg"
      >
        Pay Now
      </button></Link>
       </div>
    </div>
    <PageFooter/>
    </div>
  )
}

export default PaymentForm
