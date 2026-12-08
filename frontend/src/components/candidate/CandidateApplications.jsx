import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/jobs.css";

function CandidateApplications() {

    const [applications, setApplications] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = async () => {

        try {

            const res = await axios.get(

                "http://127.0.0.1:8000/applications/my",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setApplications(res.data);

        }

        catch(err){

            console.log(err);

        }

    };

    return (

        <div className="jobs-container">

            <h2
    style={{
        color:"#0F172A",
        fontSize:"28px",
        fontWeight:"700",
        marginBottom:"20px"
    }}
>
    📄 My Applications
</h2>

            <div className="jobs-grid">

                {

                    applications.map((app)=>(

                        <div
                            key={app.id}
                            className="job-card"
                        >

                            <h3>{app.job_title}</h3>

                            <p>

                                <b>Company:</b> {app.company}

                            </p>

                            <p>

                                <b>Location:</b> {app.location}

                            </p>

                            <p>

                                <b>Status:</b> {app.status}

                            </p>

                            <p>

                                <b>AI Score:</b> {app.ai_score}%

                            </p>

                            <p>

                                <b>Date:</b>

                                {" "}

                                {new Date(app.created_at).toLocaleDateString()}

                            </p>
                            {applications.length === 0 && (
    <p>No applications yet 🚀</p>
)}

                        </div>
                        

                    ))

                }

            </div>

        </div>

    );

}

export default CandidateApplications;