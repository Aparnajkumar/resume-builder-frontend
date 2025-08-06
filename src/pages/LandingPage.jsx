import React from 'react'
import {Link} from 'react-router-dom'

function LandingPage() {
  return (
    <>
      {/* hero */}
      <div className="container-fluid d-flex justify-content-center align-items-center " style={{
        width: "100%", height: "480px", backgroundImage: "url(https://bunny-wp-pullzone-3xue3q6yzy.b-cdn.net/wp-content/uploads/2024/11/EM-BLOG-what-is-corporate-communications-1453843862.png)", backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }} >

        <div className="row w-100" >
          <div className="col-4"></div>
          <div className="col-4 mt-5 shadow d-flex justify-content-center text-center align-items-center">
            <div className='p-4'>
              <h2>Designed to get hired</h2>
              <h4>Your skills your story, your next job- all in one</h4>
<Link to={"/resumegenerator"}>             
 <button type="button" className='bg-info p-1 shadow border rounded text-white'>Make your Resume</button>
</Link>
            </div>
          </div>
          <div className="col-4"></div>
        </div>
      </div>
      {/* tools */}
      <h1 className='text-center mt-5'>Tools</h1>
      <div className="container-fluid">
        <div className="row">
          <div className="col-6">
            <h2>Resume</h2>
            <p>Create unlimited new resumes and eaily edit them afterwards</p>
            <h2>Cover Letters</h2>
            <p>Easily write profesional cover letters</p>
            <h2>Jobs</h2>
            <p>Automatically receive new and relevant job posting</p>
            <h2>Applications</h2>
            <p>Effortlesly manage and track your job applications in an organised manner</p>
          </div>
          <div className="col-6">
            <img className='img-fluid' src="https://www.theladders.com/wp-content/uploads/resume-190916.jpg" alt="" />
          </div>
        </div>
      </div>

      {/* testimony */}
      <div className="container-fluid">
        <h1 className='text-center mt-5'>Testimony</h1>
        <div className="row mb-4">
          <div className="col-8">
            <h2>Trusted by professionals worldwide</h2>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi accusamus sequi recusandae, deleniti aut sunt omnis, quibusdam commodi reiciendis perspiciatis dignissimos facere! Totam repudiandae porro praesentium ullam maiores? Itaque voluptatum, nisi magni eos dolorem exercitationem ducimus cumque possimus dolore debitis rem, officia enim veniam blanditiis! Incidunt possimus ipsam eius. Quaerat.</p>
          </div>
          <div className="col-4 " >
            <img src="https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2438031869.jpg" alt="" width="100px" height="100px" className='me-4' />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY0_sy5dSQ_44g7lnT3Cp2lS34AEEM-m5oKw&s" alt="" width="100px" height="100px" className='me-4' />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYpJC7cqHoyl0McX26Q0iN1ElU97EOEo7o4A&s" alt="" width="100px" height="100px" /><br />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAAtUpdeFUgsayWWRHXgvTWIsRIoI-TKkw2l4hBQ7JWGCYEJmND5SVt7z0BZiDhDtRPeQ&usqp=CAU" alt="" width="100px" height="100px" className='me-4 mt-3' />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRayMkuBqUhZuGeuKiz3JYnRwyAbq_IXiH2UQ&s" alt="" width="100px" height="100px" className='me-4 mt-3' />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQROudeJ67k20RlZ0OzML1wvo7ULC_69l5oYlcVYrDXd6TKyBLJjNWFfAbMFYla-9CpgGg&usqp=CAU" alt="" width="100px" height="100px" className='mt-3' />
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingPage