import React, { useState } from 'react'
import StepperComponent from '../Components/StepperComponent'
import Preview from '../Components/Preview'

function Form() {
  const [resumeData, setResumeData] = useState({
    name: "",
    jobTitle: "",
    location: "",
    email: "",
    phoneNumber: "",
    gitHub: "",
    linkedIn: "",
    portfolio: "",
    courseName: "",
    college: "",
    university: "",
    year: "",
    jobRole: "",
    company: "",
    companyLocation: "",
    duration: "",
    skills: [],
    summary: ""
  })
  const [isFinished, setIsFinished] = useState(false)
  const[EditId,setEditId]=useState("")

  return (
    <>
      <div className="ms-5 mt-5">
        {
          isFinished ?
            <div className="row">
              <div className="col-3"></div>
              <div className="col-md-6">
                <Preview isFinished={isFinished} resumeData={resumeData} EditId={EditId} setResumeData={setResumeData} />
              </div>
              <div className="col-3"></div>
            </div>
            :

            <div className="row">
              <div className="col-md-6">
                <StepperComponent setEditId={setEditId} resumeData={resumeData} setResumeData={setResumeData} setIsFinished={setIsFinished} />
              </div>
              <div className="col-md-6">
                <Preview resumeData={resumeData} />
              </div>
            </div>
        }
      </div>
    </>
  )
}

export default Form