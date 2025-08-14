
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage'
import Auth from './Pages/Auth'
import UserType from './Pages/UserType'
import FreelancerDashboard from './Freelancer/Pages/FreelancerDashboard'
import FreelancerOnboarding from './Freelancer/Pages/FreelancerOnboarding'
import FindWork from './Freelancer/Pages/FindWork'
import FreelancerWorks from './Freelancer/Pages/FreelancerWorks'
import FreelancerMessages from './Freelancer/Pages/FreelancerMessages'
import FreelancerProposals from './Freelancer/Pages/FreelancerProposals'
import Reviews from './Freelancer/Pages/Reviews'
import FreelancerViewJobDetails from './Freelancer/Pages/FreelancerViewJobDetails'
import FreelancerProfile from './Freelancer/Pages/FreelancerProfile'
import FreelancerEarnings from './Freelancer/Pages/FreelancerEarnings'
import ClientDashboard from './Clients/Pages/ClientDashboard'
import ClientInfo from './Clients/Pages/ClientInfo'
import ClientPostJob from './Clients/Pages/ClientPostJob'
import JobPostForm from './Clients/Pages/JobPostForm'
import ClientJobDeatails from './Clients/Pages/ClientJobDeatails'
import ViewRecievedBids from './Clients/Pages/ViewRecievedBids'
import ViewBidDetails from './Clients/Pages/ViewBidDetails'
import ViewFreelancer from './Clients/Pages/ViewFreelancer'
import ViewPayments from './Clients/Pages/ViewPayments'
import PaymentForm from './Clients/Pages/PaymentForm'
import ClientMessage from './Clients/Pages/ClientMessage'
import ClientProfile from './Clients/Pages/ClientProfile'
import AdminDashboard from './Admin/Pages/AdminDashboard'
import Alljobs from './Admin/Pages/Alljobs'
import AllUsers from './Admin/Pages/AllUsers'
import FreelancerApproval from './Admin/Pages/FreelancerApproval'
import FreelancerDetails from './Admin/Pages/FreelancerDetails'
import ProfileSettings from './Admin/Pages/ProfileSettings'
import Pnf from './Pages/Pnf'
import Preloader from './Components/Preloader'
import { useEffect, useState } from 'react'
import BidDetails from './Freelancer/Pages/BidDetails'
import HiredFreelancerDetails from './Clients/Pages/HiredFreelancerDetails'
import HiredFreelancers from './Clients/Pages/HiredFreelancers'
import CarousalTest from './CarousalTest'
import ApprovedjobDetails from './Freelancer/Pages/ApprovedjobDetails'
import ViewFreelancerReviews from './Clients/Pages/ViewFreelancerReviews'
import ViewSubmittedWork from './Clients/Pages/ViewSubmittedWork'
import ViewAllFreelancers from './Clients/Pages/ViewAllFreelancers'
import PaymentSuccess from './Clients/Pages/PaymentSuccess'
import PaymentFaailed from './Clients/Pages/PaymentFaailed'
import PageFooter from './Components/PageFooter'



function App() {
   const [isLoading, setIsLoading] = useState(false)
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true)
    }, 5000)

  }, [])

  return (
    <>
<Routes>
  <Route path='/' element={isLoading ? <LandingPage /> : <Preloader />} />
  <Route path='/login' element={<Auth/>} />
  <Route path='/usertype' element={<UserType/>} />
  <Route path='*' element={<Pnf/>} />




 
  <Route path='/freelancer-dashboard' element={<FreelancerDashboard/>} />
  <Route path='/freelancer-onboarding/:userId' element={<FreelancerOnboarding/>} />
  <Route path='/find-works' element={<FindWork/>} />
  <Route path='/my-works' element={<FreelancerWorks/>} />
  <Route path='/freelancer-messages' element={<FreelancerMessages/>} />
  <Route path='/freelancer-messages/:clientId' element={<FreelancerMessages/>} />
  <Route path='/Approved-job-details/:jobid' element={<ApprovedjobDetails/>} />

  <Route path='/freelancer-proposals' element={<FreelancerProposals/>} />
  <Route path='/freelancer-review/:freelancerid' element={<Reviews/>} />
  <Route path='/job-details/:id' element={<FreelancerViewJobDetails/>} />
  <Route path='/freelancer-profile' element={<FreelancerProfile/>} />
  <Route path='/earnings' element={<FreelancerEarnings/>} />
  <Route path='/freelancer-bid-details/:id' element={<BidDetails/>} />

  



  <Route path='/client-dashboard' element={<ClientDashboard/>} />
  <Route path='/clientDetails/:userId' element={<ClientInfo/>} />
  <Route path='/client-post-job' element={<ClientPostJob/>} />
  <Route path='/jobPost-form' element={<JobPostForm/>} />
    <Route path='/client-job-details/:id' element={<ClientJobDeatails/>} />
  <Route path='/Recieved-bids' element={<ViewRecievedBids/>} />
  <Route path='/view-bid-details/:id' element={<ViewBidDetails/>} />
  <Route path='/view-freelancer/:id' element={<ViewFreelancer/>} />
  <Route path='/view-payments' element={<ViewPayments/>} />
<Route path='/payment-form' element={<PaymentForm/>} />
<Route path='/client-message' element={<ClientMessage/>} />
  <Route path='/client-message/:FreelancerId' element={<ClientMessage/>} />
  <Route path='/HiredFreelancerDetails/:id' element={<HiredFreelancerDetails/>} />
  <Route path='/HiredFreelancers' element={<HiredFreelancers/>} />
  <Route path='/ViewFreelancerReviews/:id' element={<ViewFreelancerReviews/>} />
  <Route path='/ViewSumbittedWork/:id' element={<ViewSubmittedWork/>} />
  <Route path='/ViewAllFreelancers/' element={<ViewAllFreelancers/>} />
  <Route path='/PaymentSuccess/' element={<PaymentSuccess/>} />
  <Route path='/PaymentFailed/' element={<PaymentFaailed/>} />







<Route path='/client-profile' element={<ClientProfile/>} />



      <Route path='/admin-dashboard'  element={<AdminDashboard/>} />
      <Route path='/allJobs'  element={<Alljobs/>} />
      <Route path='/allUsers'  element={<AllUsers/>} />
      <Route path='/approveFreelancer'  element={<FreelancerApproval/>} />
      <Route path='/freelancerdetails/:id'  element={<FreelancerDetails/>} />
      <Route path='/admin-profile'  element={<ProfileSettings/>} />



 </Routes>
 
    

 </>
  )
}

export default App
