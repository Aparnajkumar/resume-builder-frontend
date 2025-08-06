import React, { useEffect } from 'react'
import { CiEdit } from "react-icons/ci";
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { getAResumeAPI, updateResumeAPI } from '../Service/allAPI';
import { TiDeleteOutline } from 'react-icons/ti';
import { toast } from 'react-toastify';

function Edit({ EditId,setResumeData }) {
    console.log(EditId);
    const [editInputskill, setEditInputskill] = useState("")

    const [editResumedata, setEditResumeData] = useState({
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
        summary: "",
        id: ""
    })

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => {
        setShow(true);
        getEditResume()
    }
    const addskill = (addskill) => {
        console.log("Added skill from add function", addskill);
        if (!addskill) {
            toast.error(`Fill the skill`)
        } else {
            if (editResumedata.skills.includes(addskill)) {
                toast.warning(`skill already added`)
            }
            else {
                setEditResumeData({ ...editResumedata, skills: [...editResumedata.skills, addskill] })
            }
            setEditInputskill("")
        }
    }

    const handleUpdate = async () => {
        try {
            const result = await updateResumeAPI(EditId, editResumedata)
            console.log(result);
            setResumeData(result.data)
            handleClose()
        } catch (error) {
            console.log(error);

        }
    }

    const getEditResume = async () => {
        try {
            const result = await getAResumeAPI(EditId)
            console.log(result);
            setEditResumeData(result.data)
        } catch (error) {
            console.log(error);
        }
    }
    console.log(editResumedata);

    const handleDeleteskill = (deleteskill) => {
        setEditResumeData({ ...editResumedata, skills: editResumedata.skills.filter((item) => item !== deleteskill) })
    }

    return (
        <div>


            <button className=" btn btn-primary" onClick={handleShow}>
                <CiEdit />
            </button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Resume Edit</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5>Personal Information</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Full name"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.name}
                                onChange={(e) => setEditResumeData({ ...editResumedata, name: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Job Title"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.jobTitle}
                                onChange={(e) => setEditResumeData({ ...editResumedata, jobTitle: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Location"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.location}
                                onChange={(e) => setEditResumeData({ ...editResumedata, location: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <h5>Contact Details</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Email"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.email}
                                onChange={(e) => setEditResumeData({ ...editResumedata, email: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Phone number"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.phoneNumber}
                                onChange={(e) => setEditResumeData({ ...editResumedata, phoneNumber: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Git Hub Profile"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.gitHub}
                                onChange={(e) => setEditResumeData({ ...editResumedata, gitHub: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Linked In Profile"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.linkedIn}
                                onChange={(e) => setEditResumeData({ ...editResumedata, linkedIn: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                id="standard-multiline-flexible"
                                label="Portfolio Link"
                                multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.portfolio}
                                onChange={(e) => setEditResumeData({ ...editResumedata, portfolio: e.target.value })}
                            />
                        </Grid>
                    </Grid>


                    <h5>Education Details</h5>
                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                // id="standard-multiline-flexible"
                                label="Course Name"
                                // multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.courseName}
                                onChange={(e) => setEditResumeData({ ...editResumedata, courseName: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                //   id="standard-multiline-flexible"
                                label="College Name"
                                //  multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.college}
                                onChange={(e) => setEditResumeData({ ...editResumedata, college: e.target.value })}

                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                //   id="standard-multiline-flexible"
                                label="University"
                                // multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.university}
                                onChange={(e) => setEditResumeData({ ...editResumedata, university: e.target.value })}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={2}>
                        <Grid size={12}>

                            <TextField
                                //  id="standard-multiline-flexible"
                                label="Year of Passout"
                                // multiline
                                maxRows={4}
                                variant="standard"
                                fullWidth
                                value={editResumedata?.year}
                                onChange={(e) => setEditResumeData({ ...editResumedata, year: e.target.value })}
                            />
                        </Grid>
                    </Grid>


                    <div className='mt-3'>
                        <h5>Profesional Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Job or Internship"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumedata?.jobRole}
                                    onChange={(e) => setEditResumeData({ ...editResumedata, jobRole: e.target.value })}
                                />
                            </Grid>
                        </Grid>

                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Company Name"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumedata?.company}
                                    onChange={(e) => setEditResumeData({ ...editResumedata, company: e.target.value })}
                                />
                            </Grid>
                        </Grid>

                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Location"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumedata?.companyLocation}
                                    onChange={(e) => setEditResumeData({ ...editResumedata, companyLocation: e.target.value })}
                                />
                            </Grid>
                        </Grid>

                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Duration"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumedata?.duration}
                                    onChange={(e) => setEditResumeData({ ...editResumedata, duration: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>


                    <div className='mt-3'>
                        <h5>Skills & Certifications</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Add Skill"
                                    multiline
                                    // maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editInputskill}
                                    onChange={(e) => setEditInputskill(e.target.value)}
                                />
                                <Button onClick={() => addskill(editInputskill)} className='mt-3' variant='outlined'>ADD +</Button>
                                <div className="mt-3">
                                    <h5>Selected skills :</h5>
                                    <div className="">
                                        {
                                            editResumedata?.skills.map((item) => (
                                                <span className='btn btn-primary mb-3 me-3'>   {item}
                                                    <Button onClick={() => handleDeleteskill(item)} className='fs-2 me-2 text-white ' variant='outlined'><TiDeleteOutline />
                                                    </Button></span>
                                            ))
                                        }

                                    </div>
                                </div>
                                <div className='mt-3'>
                                    <h3>Added Skills:</h3>
                                </div>
                            </Grid>
                        </Grid>
                    </div >

                    <div className='mt-3'>
                        <h5>Profesional Summary</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>

                                <TextField
                                    label="Write a short summary of yourself"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    multiline
                                    value={editResumedata?.summary}
                                    onChange={(e) => setEditResumeData({ ...editResumedata, summary: e.target.value })}
                                    rows={5}
                                />
                            </Grid>
                        </Grid>
                    </div>


                </Modal.Body>
                <Modal.Footer>
                    <button className="btn btn-danger " onClick={handleClose}>
                        Close
                    </button>
                    <button onClick={handleUpdate} className='btn btn-success '>Update</button>
                </Modal.Footer>
            </Modal>

        </div>
    )
}

export default Edit