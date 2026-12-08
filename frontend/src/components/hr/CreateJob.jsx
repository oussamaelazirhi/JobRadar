import { useState } from "react";
import axios from "axios";
import "../../styles/hr.css";

function CreateJob() {

    const token = localStorage.getItem("token");

    const [job, setJob] = useState({
        title: "",
        description: "",
        skills: "",
        location: "",
        salary: ""
    });

    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const publishJob = async () => {

        try {

            await axios.post(
                "http://127.0.0.1:8000/hr/jobs",
                job,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("✅ Job published successfully");

            setJob({
                title: "",
                description: "",
                skills: "",
                location: "",
                salary: ""
            });

        } catch (err) {

            console.log(err);

            alert("Error publishing job");

        }

    };

    return (

        <div className="create-job-card">

            <div className="form-grid">

                <div className="form-group">

                    <label>Job Title</label>

                    <input
                        name="title"
                        value={job.title}
                        onChange={handleChange}
                        placeholder="Software Engineer"
                    />

                </div>

                <div className="form-group">

                    <label>Location</label>

                    <input
                        name="location"
                        value={job.location}
                        onChange={handleChange}
                        placeholder="Casablanca"
                    />

                </div>

                <div className="form-group">

                    <label>Salary</label>

                    <input
                        name="salary"
                        value={job.salary}
                        onChange={handleChange}
                        placeholder="15000 MAD"
                    />

                </div>

                <div className="form-group">

                    <label>Required Skills</label>

                    <input
                        name="skills"
                        value={job.skills}
                        onChange={handleChange}
                        placeholder="Python, FastAPI, React..."
                    />

                </div>

            </div>

            <div className="form-group">

                <label>Description</label>

                <textarea
                    rows={8}
                    name="description"
                    value={job.description}
                    onChange={handleChange}
                    placeholder="Describe the job..."
                />

            </div>

            <button
                className="publish-btn"
                onClick={publishJob}
            >
                Publish Job
            </button>

        </div>

    );

}

export default CreateJob;