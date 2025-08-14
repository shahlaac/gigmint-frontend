import React, { useState } from 'react'
import { Button, Label } from "flowbite-react";
import { Link } from 'react-router-dom';
import { clientAddJobAPI } from '../../../services/allAPIs';
import { ToastContainer, toast } from 'react-toastify';






function JobPostForm() {

  const token = sessionStorage.getItem("token")
  console.log(token);
  
  
  // state to hold job details 
  const [jobDetails, setJobdetails] = useState({
    title: "", description: "", jobType: "", duration: "", budget: "", skills:[], date: ""
  })
  const handleAddJob = async (token) => {
    const { title, description, jobType, duration, budget, skills, date } = jobDetails
    console.log(jobDetails);
    // setOpenModal(false)

    if (!title || !description || !jobType || !duration || !budget || !skills || !date) {
      toast.warn("Please fill the form", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      })
    }
    else {
      //create request header ,includes token
      const reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-type": "application/json"
      }

      try {

        const result = await clientAddJobAPI(jobDetails, reqHeader)
        console.log(result);
        if (result.status == 200) {

          toast.success("job Added Successfully", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          })
          
        }
        else {
          toast.error(result.response.data, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          })
        }

      } catch (error) {
        console.log(error);


      }

    }






  }


  return (
    <div>
       <div className="min-h-screen px-4 py-10 flex items-center justify-center">
      <div className="w-[70%] bg-teal-700/10   mb-5 rounded-2xl p-8 shadow-md">
        <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">Post a New Job</h2>

        <form className="flex  flex-col gap-5">
        
          <div>
            <Label htmlFor="title" value="Job Title" className="text-teal-700" />
            <input value={jobDetails.title} onChange={(e) => setJobdetails({ ...jobDetails, title: e.target.value })} className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
 id="title" type="text" placeholder='Job Title'  />
          </div>

          
          <div>
            <Label htmlFor="description" value="Job Description" className="text-teal-700" />
             <textarea rows={7}
             value={jobDetails.description} onChange={(e) => setJobdetails({ ...jobDetails, description: e.target.value })}
              className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  '
                name=""  placeholder="Explain Your Project" id=""></textarea>
          </div>

          
          <div>
            <Label htmlFor="budget" value="Budget (₹)" className="text-teal-700" />
            <input value={jobDetails.budget} onChange={(e) => setJobdetails({ ...jobDetails, budget: e.target.value })} placeholder='Budget' className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  ' type="text"  />
          </div>
           <div>
            <Label htmlFor="duration" value="duration " className="text-teal-700" />
            <input value={jobDetails.duration} onChange={(e) => setJobdetails({ ...jobDetails, duration: e.target.value })} placeholder='Duration' className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  ' type="text"  />
          </div>
           <div>
            <Label htmlFor="skills" value="skills " className="text-teal-700" />
            <input value={jobDetails.skills} onChange={(e) => setJobdetails({ ...jobDetails, skills: e.target.value })} placeholder='Skills' className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  ' id="" type="text"  />
          </div>

          
          <div>
            <Label htmlFor="deadline" value="Deadline" className="text-teal-700" />
            <input value={jobDetails.date} onChange={(e) => setJobdetails({ ...jobDetails, date: e.target.value })} className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white  ' type="date"  />
          </div>

          

         
          <div>
            <Label htmlFor="jobType" value="Job Type" className="text-teal-700" />
            <select className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white ' id="jobType"
            value={jobDetails.jobType} onChange={(e) => setJobdetails({ ...jobDetails, jobType: e.target.value })} >
              <option value="">Select type</option>
              <option value="hourly">Hourly</option>
              <option value="fixed">Fixed Price</option>
            </select>
          </div>

          
          <div>
            <Label htmlFor="category" value="Category" className="text-teal-700" />
            <select className='w-full rounded  !ring-white focus:!border-teal-700 focus:!ring-teal-600 focus:!outline-white ' id="category" >
              <option value="">Select category</option>
              <option value="development">Development</option>
              <option value="design">Design</option>
              <option value="writing">Writing</option>
              <option value="marketing">Marketing</option>
            </select>
          </div>
         

          {/* Submit Button */}

 <div class="flex ...">
   <div class="w-3/4 ..."></div>
  <div class="w-1/4 flex gap-5 justify-end ">
  <Link to={'/client-post-job'}>
   <Button className='!bg-teal-700  hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white' type="submit" >
              cancel
            </Button></Link>
            <Button className='!bg-teal-700  hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white' type="submit" >
              Reset
            </Button>
            <Button onClick={()=>handleAddJob(token)} className='!bg-teal-700  hover:!bg-teal-600 cursor-pointer hover:ring-2 focus:!ring-white' type="button" >
              Post
            </Button>
  </div>
 
</div>

          
        </form>
      </div>
    </div>
    <ToastContainer/>
    </div>
  )
}

export default JobPostForm
