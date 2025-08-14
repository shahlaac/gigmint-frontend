import React, { useState } from 'react';
import AdminHeader from '../Components/AdminHeader';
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



function AllUsers() {
    const [currentPage, setCurrentPage] = useState(1);

const onPageChange = (page) => setCurrentPage(page);


 
  return (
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
                <span className="sr-only">Edit</span>
              </TableHeadCell>
              <TableHeadCell>
                <span className="sr-only">Delete</span>
              </TableHeadCell>
            </TableHead>
            <TableBody className="divide-y">
             
                <TableRow  className="bg-teal-100 text-teal-700">
                  <TableCell className="whitespace-nowrap font-medium">
                   sghjdghs@gmail.com
                  </TableCell>
                  <TableCell>
                    Client
                  </TableCell>
                  <TableCell>shahla</TableCell>
                  <TableCell>
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                      src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                      alt=""
                    />
                  </TableCell>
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
  );
}

export default AllUsers;
