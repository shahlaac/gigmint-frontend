import React, { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Badge,
  TextInput,
  Tooltip,
} from "flowbite-react";
import { Pagination } from "flowbite-react";
import { Link } from 'react-router-dom';





function FreelancerApproval() {
   const [currentPage, setCurrentPage] = useState(1);
   const itemsPerPage = 4;
  const totalUsers = 100; 
  
  const onPageChange = (page) => setCurrentPage(page);
  return (
    <div>
       <div>
            
      
            <div className="p-4">
             
              <div className="mb-4 max-w-md">
                <TextInput
                  type="text"
                  placeholder="Search by email, name or type..."
                  
                 
                />
              </div>
      
             
              <div className="overflow-x-auto">
                <Table striped className="min-w-full">
                  <TableHead className="bg-teal-600 text-white">
                    <TableHeadCell>Email</TableHeadCell>
                    <TableHeadCell>User Type</TableHeadCell>
                    <TableHeadCell>Full Name</TableHeadCell>
                    <TableHeadCell>Profile Photo</TableHeadCell>
                    <TableHeadCell>
                      <span className="sr-only">Approve</span>
                    </TableHeadCell>
                    <TableHeadCell>
                      <span className="sr-only">Delete</span>
                    </TableHeadCell>
                  </TableHead>
                  <TableBody className="divide-y">
                   
                      
                     <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         shdgwyhwj@gmail.com
                        </TableCell>
                        <TableCell>
                          Freelancer
                        </TableCell>
                        <TableCell>Ayyoob</TableCell>
                        <TableCell>
                           <Tooltip content="View Freelancer" placement="top">
        <Link to={'/freelancerdetails/:id'}>
                          <img
                            className="w-10 h-10 rounded-full object-cover"
                            src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                            alt=""
                          /></Link>
      </Tooltip>
                         
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-green-700 p-2 rounded hover:underline">
                            Approve
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-red-700 p-2 rounded hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow>
                     <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         shdgwyhwj@gmail.com
                        </TableCell>
                        <TableCell>
                          Freelancer
                        </TableCell>
                        <TableCell>Ayyoob</TableCell>
                        <TableCell>
                          <img
                            className="w-10 h-10 rounded-full object-cover"
                            src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                            alt=""
                          />
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-green-700 p-2 rounded hover:underline">
                            Approve
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-red-700 p-2 rounded hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow>
                     <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         shdgwyhwj@gmail.com
                        </TableCell>
                        <TableCell>
                          Freelancer
                        </TableCell>
                        <TableCell>Ayyoob</TableCell>
                        <TableCell>
                          <img
                            className="w-10 h-10 rounded-full object-cover"
                            src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                            alt=""
                          />
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-green-700 p-2 rounded hover:underline">
                            Approve
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-red-700 p-2 rounded hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow>
                     <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         shdgwyhwj@gmail.com
                        </TableCell>
                        <TableCell>
                          Freelancer
                        </TableCell>
                        <TableCell>Ayyoob</TableCell>
                        <TableCell>
                          <img
                            className="w-10 h-10 rounded-full object-cover"
                            src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                            alt=""
                          />
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-green-700 p-2 rounded hover:underline">
                            Approve
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-white bg-red-700 p-2 rounded hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow>
                   
                  </TableBody>
                </Table>
              </div>
               <div className="flex overflow-x-auto sm:justify-center">
            <Pagination
              layout="navigation"
              currentPage={currentPage}
          totalPages={Math.ceil(totalUsers / itemsPerPage)}
              onPageChange={onPageChange}
              showIcons
        />
          </div>
            </div>
          </div>
    </div>
  )
}

export default FreelancerApproval
