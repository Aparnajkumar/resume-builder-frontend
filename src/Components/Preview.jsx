import React from 'react'
import Divider from '@mui/material/Divider';
import { FaHistory } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { Mms } from '@mui/icons-material';
import jsPDF from 'jspdf';



function Preview({ resumeData,EditId,setResumeData,isFinished }) {
  console.log(resumeData);

  const downloadPDF=async ()=>{
    const input=document.getElementById("result")//to get the id
    const canvas=await html2canvas(input,{scale:2})//convert theselected html to canvas
    const imgData=canvas.toDataURL("image/png")//convert canvas into image url

    //create pdf
    const pdf=new jsPDF("p","mm","a4")
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=(canvas.height*pdfWidth)/canvas.width
    pdf.addImage(imgData,"png",0,0,pdfWidth,pdfHeight)
    pdf.save("resume.pdf")
  }
  

  return (
    <>
      <div className="d-flex justify-content-end gap-3 mt-3 me-5">
        <Link to={"/history"}>
          <button className='btn btn-primary'><FaHistory /></button>
        </Link>

{isFinished &&
  <div>
  
          <button onClick={downloadPDF} className='btn btn-primary'><FaDownload /></button>
          <Edit EditId={EditId} setResumeData={setResumeData}/>

</div>}

        <button className='btn btn-primary'>Back</button>
      </div>


      <div id='result' className="mx-5 my-3 shadow px-5 pb-5">
        <div>
          <div className="text-center">
            <h2 className='pt-3'>{resumeData?.name||`Name`}</h2>
            <span className='pt-2 text-primary'>{resumeData?.jobTitle||`Job Title`}</span>
          </div>
          <div className="text-center mt-2">
            <h6>{resumeData?.phoneNumber}| {resumeData?.email}|{resumeData?.location}</h6>
          </div>
          <div className="mt-2 text-center">
            <a className='me-3 ms-3' href={resumeData?.gitHub}>{resumeData?.gitHub}</a>|
            <a className='me-3 ms-3' href="">{resumeData?.linkedIn}</a>|
            <a className='me-3 ms-3' href="">{resumeData?.portfolio}</a>
          </div>
        </div>
        <div className="mt-3">
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{resumeData?.summary}</p>
        </div>

        <div className="mt-3 text-center">
          <Divider>Education</Divider>
          <h6 className='mt-2'>{resumeData?.courseName}</h6>
          <h6>{resumeData?.college}| {resumeData?.university}|{resumeData?.year}</h6>
        </div>

        <div className="mt-3 text-center">
          <Divider>Profesional Experience</Divider>
          <h6 className='mt-2'>{resumeData?.jobRole}</h6>
          <h6>{resumeData?.company}| {resumeData?.companyLocation}|{resumeData?.duration}</h6>
        </div>
        <div className="mt-3 text-center">
          <Divider>Skills</Divider>
          <div className="">
            {
            resumeData.skills.map((item) => (
              <button className='me-3 mt-3 btn btn-primary'>{item}</button>
            ))
            }
          </div>

        </div>

      </div>
    </>
  )
}

export default Preview