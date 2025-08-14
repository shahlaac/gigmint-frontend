import React from 'react'
import FreelancerHeader from '../Components/FreelancerHeader'
import EarningsCard from '../Components/EarningsCard'
import { Button, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { FaFileDownload } from "react-icons/fa";
import PageFooter from '../../Components/PageFooter';


function FreelancerEarnings() {
  return (
    <div>
      <FreelancerHeader />
      <div className='my-10 mx-10'>
        <div className='flex justify-end p-5'>
          <FaFileDownload  className='text-2xl texl-bold text-teal-700'/>


        </div>

        <Table className='!bg-teal-100'>
         <TableHead className='!bg-teal-600'>
  <TableRow className='!bg-teal-100'>
    <TableHeadCell className='!bg-teal-600'>Client name</TableHeadCell>
    <TableHeadCell className='!bg-teal-600'>Job Title</TableHeadCell>
    <TableHeadCell className='!bg-teal-600'>Bid Amount</TableHeadCell>
    <TableHeadCell className='!bg-teal-600'>Payment Status</TableHeadCell>
  </TableRow>
</TableHead>
          <TableBody className="divide-y">
            <TableRow className="!bg-teal-100">
              <TableCell className="whitespace-nowrap font-medium text-gray-900">
                Jhon Doe
              </TableCell>
              <TableCell>Data Entry</TableCell>
              <TableCell>$25</TableCell>
              <TableCell>
                <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />
              </TableCell>
            </TableRow>
            <TableRow className="!bg-teal-100">
              <TableCell className="whitespace-nowrap font-medium text-gray-900">
                Jhon Doe
              </TableCell>
              <TableCell>Data Entry</TableCell>
              <TableCell>$25</TableCell>
              <TableCell>
                <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />
              </TableCell>
            </TableRow>
            <TableRow className="!bg-teal-100">
              <TableCell className="whitespace-nowrap font-medium text-gray-900">
                Jhon Doe
              </TableCell>
              <TableCell>Data Entry</TableCell>
              <TableCell>$25</TableCell>
              <TableCell>
                <img width={'100px'} src="https://psdstamps.com/wp-content/uploads/2019/12/received-stamp-png.png" alt="" />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <div className='text-center text-red-500 text-xl font-bold'>
          <p>Total Earnings : $123</p>
        </div>

        <div className='flex items-center justify-center my-10'>
          <Button className='!bg-teal-700 hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white'>
            Withdraw Earnings
          </Button>
        </div>

      </div>
      <PageFooter/>
    </div>
  )
}

export default FreelancerEarnings
