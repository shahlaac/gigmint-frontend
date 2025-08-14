import React from 'react'
import AdminHeader from '../Components/AdminHeader'
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdSpaceDashboard } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { TbUserDollar } from "react-icons/tb";
import { ImProfile } from "react-icons/im";




import AllUsers from './AllUsers';
import FreelancerApproval from './FreelancerApproval';
import Alljobs from './Alljobs';
import ProfileSettings from './ProfileSettings';

function AdminDashboard() {
  return (
    <div>
     <AdminHeader/>
       <Tabs aria-label="Tabs with icons" variant="underline">
      <TabItem active title="Dashboard" icon={MdSpaceDashboard}>
       <div>
        <div class="flex my-10 ">
  <div class="w-1/2 text-center bg-teal-700 mx-10 rounded text-white  dark:text-teal-300  p-5 border-2 border-teal-500 dark:border-white">
  <h1>Total Users</h1>
  <h2>100+</h2>
  </div>
  <div class="w-1/2 text-center  bg-teal-700 mx-10 rounded text-white  dark:text-teal-300 mx-10 p-5 border-2 border-teal-500 dark:border-white">
  <h1>Total Jobs</h1>
  <h2>100+</h2>
  </div>
  

</div>
  <div class="flex my-10">
  <div class="w-1/2 text-center  bg-teal-700 mx-10 rounded text-white  dark:text-teal-300  p-5 border-2 border-teal-500 dark:border-white">
  <h1>Total Clkients</h1>
  <h2>100+</h2>
  </div>
  <div class="w-1/2 text-center  bg-teal-700 mx-10 rounded text-white  dark:text-teal-300  p-5 border-2 border-teal-500 dark:border-white">
  <h1>Total Freelancers</h1>
  <h2>100+</h2>
  </div>
  

</div>
       </div>
      </TabItem>
      <TabItem title="Users" icon={FiUsers }>
        <AllUsers/>
      </TabItem>
      <TabItem title="Freelancers" icon={TbUserDollar}>
       <FreelancerApproval/>
      </TabItem>
      <TabItem title="Jobs" icon={ImProfile}>
       <Alljobs/>
      </TabItem>
      <TabItem title="Profile" icon={ImProfile}>
       <ProfileSettings/>
      </TabItem>
      
    </Tabs>
     
    </div>
    
    
  )
}

export default AdminDashboard
