import React from 'react'
import { Link } from 'react-router-dom'

function ResumeGenerator() {
  return (
    <>
      <div className="container-fluid">
        <div className="row text-center">
          <h1 className='p-3'>Create a job winning resume here</h1>
          <div className="col-6 p-5">
            <div class="card shadow" style={{ width: "15rem;", height:"15rem" }}>
              <img src="..." class="card-img-top" alt="" />
              <div class="card-body">
                <h3 class="card-title">Add your Information</h3>
                <p>Add pre-written examples to each section</p>
                <h4 class="card-text">Step 1</h4>
              </div>
            </div>
          </div>
          <div className="col-6 p-5">
            <div class="card shadow" style={{ width: "10rem;", height:"15rem" }}>
              <img src="..." class="card-img-top" alt="" />
              <div class="card-body">
                <h3 class="card-title">Download your Resume</h3>
                <p>Download and start applying</p>
                <h4 class="card-text">Step 2</h4>
              </div>
            </div>
          </div>

        </div>
        <div className='text-center'> 
<Link to={"/form"}>        
  <button className='p-1 bg-dark text-white m-3' type='button'>Lets Start</button>
  </Link>
          </div>
      </div>
    </>
  )
}

export default ResumeGenerator