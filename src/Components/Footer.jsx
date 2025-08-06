import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";



function Footer() {
    return (
        <div>

            <div className="container-fluid " style={{backgroundColor:"#009688"}}>
                <div className="row">
                    <div className="col-4">
                        <h1>RBuilder</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius aperiam quos nam nobis repellat veritatis commodi. Vitae aliquid debitis fuga.</p>
                    </div>
                    <div className="col-4 text-center">
                        <h1 >Quick Links</h1>
                        <ul className='' type="none">
                            <li>Home</li>
                            <li>Resume Creator</li>
                            <li>History</li>
                        </ul>
                    </div>
                    <div className="col-4 ">
                        <form action="">
                            <div className='d-flex justify-contents-between align-items-center mt-3'>
                                <input type="text" className='form-control me-3' placeholder='Enter your Email' />
                                <button varient='outlined' color='warning' className='text-light bg-dark py-1' type="button">Subscribe</button>
                            </div>
                        </form>
                        <div className='d-flex justify-contents-between align-items-center mt-5 '>
                            <FaFacebook className='fs-2 ' />
                            <FaInstagram className='fs-2' />
                            <FaSquareXTwitter className='fs-2' />
                            <FaLinkedin className='fs-2' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer