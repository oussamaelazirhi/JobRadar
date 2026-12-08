import { useEffect, useState } from "react";
import axios from "axios";
import { useMemo } from "react";

import CandidateJobCard from "./CandidateJobCard";
import "../../styles/jobs.css";

function CandidateJobs() {

    const [jobs, setJobs] = useState([]);

    const token = localStorage.getItem("token");

    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/candidate/jobs",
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

    const applyJob = async (jobId) => {

        try {

            await axios.post(
                `http://127.0.0.1:8000/applications/apply/${jobId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Application sent successfully 🚀");

        } catch (err) {

            alert("Error applying job");

        }

    };

    const filteredJobs = useMemo(() => {

    return jobs.filter(job => {

        const text = `
            ${job.title}
            ${job.company}
            ${job.location}
            ${job.ai_explanation}
        `.toLowerCase();

        return text.includes(search.toLowerCase());

    });

}, [jobs, search]);

    return (

        <div className="jobs-container">

            <h2
    style={{
        color:"#0F172A",
        fontSize:"28px",
        fontWeight:"700",
        marginBottom:"20px"
    }}
> Recommended Jobs
</h2>
            <input
    type="text"
    placeholder="Search jobs..."

    value={search}

    onChange={(e)=>setSearch(e.target.value)}

    className="search-input"
/>

            <div className="jobs-grid">

                {filteredJobs.map((job) => (

                    <CandidateJobCard
                        key={job.id}
                        job={job}
                        onApply={applyJob}
                    />

                ))}

            </div>

        </div>

    );

}

export default CandidateJobs;