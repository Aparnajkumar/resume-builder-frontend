//1. add resume details to the server - post-reqBody

import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

//add resume  details to server
export const addResumeAPI=async (reqBody)=>{
    return await commonAPI("post",`${serverURL}/resumes`,reqBody)
}
//get all resumes
export const getAllResumeAPI=async ()=>{
    return await commonAPI("get",`${serverURL}/resumes`,"")
}

//delete resume
export const deleteResumeAPI=async (id)=>{
    return await commonAPI("delete",`${serverURL}/resumes/${id}`,"")
}
//get a resume
export const getAResumeAPI=async (id)=>{
    return await commonAPI("get",`${serverURL}/resumes/${id}`,"")
}
//update resume api
export const updateResumeAPI=async (id,reqBody)=>{
    return await commonAPI("put",`${serverURL}/resumes/${id}`,reqBody)
}