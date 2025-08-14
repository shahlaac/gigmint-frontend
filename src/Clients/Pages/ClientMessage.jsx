import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import { Avatar } from 'flowbite-react';
import { FiPaperclip, FiSend } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ClientHeader from '../Components/ClientHeader';
function ClientMessage() {
   const { FreelancerId } = useParams();
  
  return (
    <div>
      <ClientHeader/>
       <div className="flex h-[90vh] bg-white rounded shadow overflow-hidden">
            {/* Sidebar */}
            <div className="w-1/4 border-r p-4 bg-gray-50 overflow-y-auto">
              <h2 className="text-xl font-bold text-gray-700 mb-4">Messages</h2>
              <div className="space-y-3">
                {/* Dummy chat cards for design only */}
               <Link
        to="/client-message/:id" // Replace with actual ID
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-teal-100 cursor-pointer transition"
      >
        <Avatar rounded size="sm" />
        <div>
          <p className="font-semibold text-sm text-gray-800">Freelancer 1</p>
          <p className="text-xs text-gray-500 truncate">dmfdlnfnd</p>
        </div>
      </Link>
      
      <Link
        to="/client-message/:id"
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-teal-100 cursor-pointer transition"
      >
        <Avatar rounded size="sm" />
        <div>
          <p className="font-semibold text-sm text-gray-800">Freelancer 2</p>
          <p className="text-xs text-gray-500 truncate">dcmdmckdm</p>
        </div>
      </Link>
      
              </div>
            </div>
      
            {/* Chat Window */}
            <div className="flex-1 flex flex-col">
              {FreelancerId ? (
                <>
                  {/* Chat Header */}
                  <div className="border-b p-4 flex items-center gap-3 bg-teal-600 text-white">
                    <Avatar />
                    <div>
                      <h3 className="text-lg font-semibold">Freelancer</h3>
                      <p className="text-sm opacity-75">Online</p>
                    </div>
                  </div>
      
                  {/* Chat Body */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    <div className="flex justify-start">
                      <div className="bg-white p-3 rounded-lg max-w-md text-sm shadow">
                        Hello, thanks for accepting my bid
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-teal-600 text-white p-3 rounded-lg max-w-md text-sm shadow">
                        Welcome,Lets discuss
                      </div>
                    </div>
                  </div>
      
                 
                  <div className="border-t p-3 flex items-center gap-2">
                    <label htmlFor="fileUpload" className="cursor-pointer">
                      <FiPaperclip className="w-5 h-5 text-gray-600" />
                      <input id="fileUpload" type="file" className="hidden" />
                    </label>
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 p-2 border rounded-lg text-sm focus:ring-teal-500"
                    />
                    <button className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-lg">
                      <FiSend className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
               
                <div className="flex-1 flex items-center justify-center text-gray-400 text-center p-6">
                  <p>Select a conversation to start chatting.</p>
                </div>
              )}
            </div>
          </div>
    </div>
  )
}

export default ClientMessage
