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
} from "flowbite-react";
import { Pagination } from "flowbite-react";


function Alljobs() {
  const [currentPage, setCurrentPage] = useState(1);
  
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
                    <TableHeadCell>Job Title</TableHeadCell>
                    <TableHeadCell>Posted By</TableHeadCell>
                    <TableHeadCell>Budget</TableHeadCell>
                    <TableHeadCell>Bids Recieved</TableHeadCell>
                    <TableHeadCell>Status</TableHeadCell>

                    <TableHeadCell>
                      <span className="sr-only">Edit</span>
                    </TableHeadCell>
                    <TableHeadCell>
                      <span className="sr-only">Delete</span>
                    </TableHeadCell>
                  </TableHead>
                  <TableBody className="divide-y">
                   
                      <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         Graphic Designing
                        </TableCell>
                        <TableCell>
                          Dua@gmail.com
                        </TableCell>
                        <TableCell>$25</TableCell>
                        <TableCell>55</TableCell>
                        <TableCell>Hiring</TableCell>


                        
                        <TableCell>
                          <a href="#" className="font-medium text-teal-700 hover:underline">
                            Edit
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-red-600 hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow>

                      <TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         Graphic Designing
                        </TableCell>
                        <TableCell>
                          Dua@gmail.com
                        </TableCell>
                        <TableCell>$25</TableCell>
                        <TableCell>55</TableCell>
                        <TableCell>Hiring</TableCell>


                        
                        <TableCell>
                          <a href="#" className="font-medium text-teal-700 hover:underline">
                            Edit
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-red-600 hover:underline">
                            Delete
                          </a>
                        </TableCell>
                      </TableRow><TableRow  className="bg-teal-100 text-teal-700">
                        <TableCell className="whitespace-nowrap font-medium">
                         Graphic Designing
                        </TableCell>
                        <TableCell>
                          Dua@gmail.com
                        </TableCell>
                        <TableCell>$25</TableCell>
                        <TableCell>55</TableCell>
                        <TableCell>Hiring</TableCell>


                        
                        <TableCell>
                          <a href="#" className="font-medium text-teal-700 hover:underline">
                            Edit
                          </a>
                        </TableCell>
                        <TableCell>
                          <a href="#" className="font-medium text-red-600 hover:underline">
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
              totalPages={100}
              onPageChange={onPageChange}
              showIcons
        />
          </div>
            </div>
          </div>
    </div>
  )
}

export default Alljobs
