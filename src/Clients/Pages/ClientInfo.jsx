import React, { useState } from 'react'
import ClientHeader from '../Components/ClientHeader'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { clientDetailsAPI } from '../../../services/allAPIs';





function ClientInfo() {
  const { userId } = useParams();
  console.log("client ID:", userId);
  const navigate = useNavigate()

  const [clientdetails, setClientDetails] = useState({
    fullName: "", bio: "", phone: ""
  })
  console.log(clientdetails);
  const handleclientDetails = async () => {
    const { fullName, bio, phone } = clientdetails
    if (!fullName || !bio || !phone) {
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
    } else {
      try {
        const result = await clientDetailsAPI({ ...clientdetails, userId })
        console.log(result);
        if (result.status == 201) {
          toast.success("client details added successfully", {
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
             navigate(`/login`)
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
        



      } catch (err) {
        console.log("err" + err);

      }

    }
  }

  return (
    <div>
      <div>
        <img className='w-[200px] mt-3' src="/src/assets/gigmint.png" alt="" />

      </div>
      <div className="min-h-screen flex items-center justify-center my-10 px-4">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-3xl font-bold text-teal-700 text-center mb-6">Client Registration</h2>

          <form className="space-y-5">
            <div>
              <label className="block text-teal-700 mb-1 font-medium">Full Name</label>
              <input
                value={clientdetails.fullName} onChange={e => setClientDetails({ ...clientdetails, fullName: e.target.value })}
                type="text"
                className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            {/* <div>
            <label className="block text-teal-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div> */}

            {/* <div>
            <label className="block text-teal-700 mb-1 font-medium">Password</label>
            <input
              type="password"
              className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div> */}

            {/* <div>
            <label className="block text-teal-700 mb-1 font-medium">Confirm Password</label>
            <input
              type="password"
              className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div> */}
            <div>
              <label className="block text-teal-700 mb-1 font-medium">About You</label>
              <textarea
                value={clientdetails.bio} onChange={e => setClientDetails({ ...clientdetails, bio: e.target.value })}
                rows="3"
                className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
              ></textarea>
            </div>

            <div>
              <label className="block text-teal-700 mb-1 font-medium">Phone Number</label>
              <input
                value={clientdetails.phone} onChange={e => setClientDetails({ ...clientdetails, phone: e.target.value })}
                type="tel"
                className="w-full border border-teal-700/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>





            {/* <div className='w-50 '>
              <label className="block mb-2 font-semibold text-teal-700">Upload Your Profile Picture</label>

            <label  htmlFor="imagefile" >
              <input type="file"  id="imagefile" className='' style={{ display: 'none' }} />
              <img className='w-full' src="https://cdn-icons-png.flaticon.com/512/8608/8608769.png" alt="" />
            </label>
            </div> */}

            <div className="pt-4">
              <button
                onClick={handleclientDetails}
                type="button"
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />

    </div>
  )
}

export default ClientInfo
