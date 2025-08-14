import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { freelancerdetailsAPI, registerAPI } from '../../../services/allAPIs';
import { useParams } from "react-router-dom";





const steps = [
  'Basic Info',
  'Skills & Category',

  'Experience',
  'Education',

  'portfolio',
  'Tag',
  'Submit'
];


function FreelancerOnboarding() {

  const { userId } = useParams();
  console.log("Freelancer ID:", userId);


  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const navigate = useNavigate();

  

  const [freelancerDetails, setFreelancerDetails] = useState({

   
    tag: "",
    bio: "",
   
    category: "",
    skills: [],
    experience: { company: "", years: "",from:"",to:"",description:"" },
    education: {
      university: "",
      stream: ""
    },
    portfolio: "",
    linkedin: "",
    github: "",
    twitter: "",
    // profilephoto: "",
    role: "freelancer"
  })
console.log(freelancerDetails);

// freelancer register method
    const freelancerRegister = async() =>{
      const {username,email,tag,bio,password,category,skills,experience,education,portfolio,linkedin,github,twitter} = freelancerDetails

      if(!tag || !bio || !category || !skills || !experience|| !education|| !portfolio|| !linkedin|| !github|| !twitter ){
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
      }else{
        //api call for register
        try{
          const result = await freelancerdetailsAPI({...freelancerDetails,userId})
          console.log(result);
          if(result.status == 201){
             toast.success("freelancer details added successfully", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })
          setTimeout(() => {
             navigate(`/freelancer-dashboard`)
          }, 4000)
           
        }else{
          toast.error(result.data, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
          })

        }
          

        }catch(err){
          console.log(err);
          
          
        }
      }
      
    }







  return (
    <div>
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 text-center">
              <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center font-bold text-white ${index <= currentStep ? 'bg-teal-600' : 'bg-gray-300'}`}>{index + 1}</div>
              <p className={`mt-2 text-sm ${index <= currentStep ? 'text-teal-700 font-semibold' : 'text-gray-500'}`}>{step}</p>
            </div>
          ))}
        </div>

        <div className="border rounded-xl p-6 shadow-md">
          {currentStep === 0 && (
            <div>
             <label className="block mb-2 font-semibold text-teal-700">You Like To Represent You As :</label>
              <input onChange={e => setFreelancerDetails({ ...freelancerDetails, tag: e.target.value })} value={freelancerDetails.tag}  type="text" placeholder='Eg : software Developer' className="w-full p-2 border rounded" />
              <label className="block mb-2 font-semibold text-teal-700">Bio</label>
              <textarea onChange={e => setFreelancerDetails({ ...freelancerDetails, bio: e.target.value })} value={freelancerDetails.bio}  rows={'6'} type="text" className="w-full p-2 border rounded" ></textarea>
           
              <div className='flex flex-col justify-center items-center mt-5'>
                {/* <div className='w-50 '>
                  <label className="block mb-2 font-semibold text-teal-700">Upload Your Profile Picture</label>

                  <label htmlFor="imagefile" >
                    <input
                    value={freelancerDetails.profilephoto} 
                    onChange={(e) =>
                      setFreelancerDetails({ ...freelancerDetails, profilePhoto: e.target.files[0] })} type="file" id="imagefile" style={{ display: 'none' }} />
                    <img className='w-full' src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
                  </label>
                </div> */}
              </div>
            </div>
          )}
          {currentStep === 1 && (
            <div>
              <label className="block mb-2 font-semibold text-teal-700">Category</label>
              <select value={freelancerDetails.category}  className="w-full p-2 border rounded" onChange={e => setFreelancerDetails({ ...freelancerDetails, category: e.target.value })}>
                <option>Web Development</option>
                <option>Design</option>
                <option>Marketing</option>
              </select>
              <label className="block mb-2 font-semibold text-teal-700">Skills</label>
              <input value={freelancerDetails.skills}  onChange={e => setFreelancerDetails({ ...freelancerDetails, skills: e.target.value })} type="text" className="w-full p-2 border rounded mb-4" placeholder="e.g. React, Node.js" />

            </div>
          )}
          {currentStep === 2 && (
            <div>
              <label className="block mb-2 font-semibold text-teal-700">Experience (if Any)</label>

              <div>
                <label className="block mb-2 font-semibold text-teal-700">Company</label>
                <input value={freelancerDetails.experience.company}  onChange={e=>setFreelancerDetails({...freelancerDetails,experience:{...freelancerDetails.experience,company:e.target.value}})} type="text" className="w-full p-2 border rounded" />
              </div>
              <div className='flex gap-2'>
                <div>
                <label className="block mb-2 w-85 font-semibold text-teal-700">from</label>
                <input value={freelancerDetails.experience.from}  onChange={e=>setFreelancerDetails({...freelancerDetails,experience:{...freelancerDetails.experience,from:e.target.value}})} type="date" className="w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block mb-2 w-85 font-semibold text-teal-700">To :</label>
                <input value={freelancerDetails.experience.to}  onChange={e=>setFreelancerDetails({...freelancerDetails,experience:{...freelancerDetails.experience,to:e.target.value}})} type="date" className="w-full p-2 border rounded" />
              </div>
              </div>
              <label className="block mb-2 font-semibold text-teal-700">description</label>
              <textarea value={freelancerDetails.experience.description} onChange={e=>setFreelancerDetails({...freelancerDetails,experience:{...freelancerDetails.experience,description:e.target.value}})} rows={7}  type="text" className="w-full p-2 border rounded" ></textarea>
            </div>
          )}
          {currentStep === 3 && (
            <div>
              <label className="block mb-2 font-semibold text-teal-700">Education</label>

              <div>
                <label className="block mb-2 font-semibold text-teal-700">University</label>
                <input value={freelancerDetails.education.university} onChange={e=>setFreelancerDetails({...freelancerDetails,education:{...freelancerDetails.education,university:e.target.value}})}  type="text" className="w-full p-2 border rounded" />
              </div>
              <label className="block mb-2 font-semibold text-teal-700">Stream</label>
              <input value={freelancerDetails.education.stream} onChange={e=>setFreelancerDetails({...freelancerDetails,education:{...freelancerDetails.education,stream:e.target.value}})}  type="text" className="w-full p-2 border rounded" />
            </div>
          )}
          {currentStep === 4 && (
            <div>
              <label className="block mb-2 font-semibold text-teal-700">Enter Portfolio Link</label>
              <input value={freelancerDetails.portfolio} onChange={e=>setFreelancerDetails({...freelancerDetails,portfolio:e.target.value})} type="text" className="w-full p-2 border rounded" />
              <label   className="block mb-2 font-semibold text-teal-700">LinkedIn</label>
              <input  value={freelancerDetails.linkedin} onChange={e=>setFreelancerDetails({...freelancerDetails,linkedin:e.target.value})} type="text" className="w-full p-2 border rounded" />
              <label  className="block mb-2 font-semibold text-teal-700">GitHub</label>
              <input  value={freelancerDetails.github} onChange={e=>setFreelancerDetails({...freelancerDetails,github:e.target.value})} type="text" className="w-full p-2 border rounded" />
              <label className="block mb-2 font-semibold text-teal-700">Twitter</label>
              <input  value={freelancerDetails.twitter} onChange={e=>setFreelancerDetails({...freelancerDetails,twitter:e.target.value})} type="text" className="w-full p-2 border rounded" />
              {/* <label className="block mb-2 font-semibold text-teal-700">LinkedIn</label>
              <input type="text" className="w-full p-2 border rounded" /> */}




            </div>
          )}
          {/* {currentStep === 5 && (
            <div>
              <label className="block mb-2 font-semibold text-teal-700">You Like To Represent You As :</label>
              <input type="text" className="w-full p-2 border rounded" placeholder='Eg : Software Developer,Content Creator' />



            </div>
          )} */}
          {currentStep === 5 && (
            <div className="text-center text-green-700 font-bold text-lg">
              All steps completed! Click Submit to finish.
            </div>
          )}

          <div className="flex justify-between mt-6">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
            >
              Back
            </button>
            {currentStep < steps.length - 1 ? (
              <button
                onClick={nextStep}
                className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
              >
                Next
              </button>
            ) : (
              <Link >
                <button onClick={freelancerRegister}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Submit
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  )
}

export default FreelancerOnboarding
