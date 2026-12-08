import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
    MapPin,
    Wallet,
    Briefcase,
    Eye,
    Pencil,
    Trash2,
    Lock
} from "lucide-react";

import "../../styles/hr.css";

function MyJobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/hr/jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setJobs(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const closeJob = async (id) => {

        await axios.put(

            `http://127.0.0.1:8000/hr/jobs/${id}/close`,

            {},

            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }

        );

        loadJobs();

    };

    const deleteJob = async(id)=>{

        if(!window.confirm("Delete this job ?"))
            return;

        await axios.delete(

            `http://127.0.0.1:8000/hr/jobs/${id}`,

            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }

        );

        loadJobs();

    };

    return(

        <div className="jobs-grid">

            {

                jobs.map(job=>(

                    <div
                        key={job.id}
                        className="hr-job-card"
                    >

                        <div className="job-top">

                            <div>

                                <h3>

                                    {job.title}

                                </h3>

                                <p>

                                    {job.company}

                                </p>

                            </div>

                            <span
                                className={
                                    job.is_active
                                    ? "status-active"
                                    : "status-closed"
                                }
                            >

                                {
                                    job.is_active
                                    ? "Active"
                                    : "Closed"
                                }

                            </span>

                        </div>

                        <div className="job-info">

                            <span>

                                <MapPin size={16}/>

                                {job.location}

                            </span>

                            <span>

                                <Wallet size={16}/>

                                {job.salary}

                            </span>

                        </div>

                        <div className="skills-wrapper">

                            {

                                job.skills &&
                                job.skills
                                .split(",")

                                .map((skill,index)=>(

                                    <span
                                        key={index}
                                        className="skill-badge"
                                    >

                                        {skill.trim()}

                                    </span>

                                ))

                            }

                        </div>

                        <div className="job-buttons">

                            <button
                                className="blue-btn"
                                onClick={()=>navigate(`/hr/jobs/${job.id}/applications`)}
                            >

                                <Eye size={17}/>

                                Applications

                            </button>

                            <button
                                className="gray-btn"
                                onClick={()=>navigate(`/hr/jobs/edit/${job.id}`)}
                            >

                                <Pencil size={17}/>

                                Edit

                            </button>

                            <button
                                className="orange-btn"
                                onClick={()=>closeJob(job.id)}
                            >

                                <Lock size={17}/>

                                Close

                            </button>

                            <button
                                className="red-btn"
                                onClick={()=>deleteJob(job.id)}
                            >

                                <Trash2 size={17}/>

                                Delete

                            </button>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default MyJobs;