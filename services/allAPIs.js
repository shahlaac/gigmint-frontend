import { commonAPI } from "./commonAPI";
import { ServerURL } from "./ServerURL";

//register api

export const registerAPI = (reqBody)=>{
    return commonAPI('POST',`${ServerURL}/api/register`,reqBody,{})
}
export const loginAPI = (reqBody)=>{
    return commonAPI('POST',`${ServerURL}/api/login`,reqBody,{})
}

export const googleloginAPI = (reqBody)=>{
    return commonAPI('POST',`${ServerURL}/api/google-login`,reqBody,{})
}


/////freelancer details - post
export const freelancerdetailsAPI = (reqBody)=>{
    return commonAPI('POST',`${ServerURL}/api/freelancer-details`,reqBody,{})
}

//client details - post
export const clientDetailsAPI = (reqBody)=>{
    return commonAPI('POST',`${ServerURL}/api/client-details`,reqBody,{})
}
export const clientAddJobAPI = (reqBody,reqHeader) => {
    return commonAPI('POST',`${ServerURL}/api/client-addjobs`,reqBody,reqHeader)

}
//client get jobs
export const clientGetAllJobsAPI = (reqHeader) => {
    return commonAPI('GET',`${ServerURL}/api/client-getalljobs`,"",reqHeader)
}
//client get a job details
export const clientGetAJobAPI = (id,reqHeader) => {
    return commonAPI('GET',`${ServerURL}/api/clientGetAJob/${id}`,"",reqHeader)
}
//client get all freelancers
export const clientGetAllFreelancersAPI = (reqHeader) => {
    return commonAPI('GET',`${ServerURL}/api/client-getallfreelancers`,"",reqHeader)
}
// client-getAfreelancer
export const clientGetAFreelancerAPI = (id,reqHeader) => {
    return commonAPI('GET',`${ServerURL}/api/client-getAfreelancer/${id}`,"",reqHeader)
}