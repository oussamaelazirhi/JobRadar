import { useEffect, useState } from "react";
import axios from "axios";

import HrSidebar from "../components/hr/HrSidebar";
import HrStats from "../components/hr/HrStats";
import MyJobs from "../components/hr/MyJobs";
import CreateJob from "../components/hr/CreateJob";


import "../styles/hr.css";
import "../styles/dashboard.css";


function HrDashboard() {

    const token = localStorage.getItem("token");

    const [user, setUser] = useState({});
    const [stats, setStats] = useState({});
    const [jobs, setJobs] = useState([]);
    const [candidates, setCandidates] = useState([]);

    useEffect(() => {

        loadEverything();

    }, []);

    const loadEverything = async () => {

        try {

            const userRes = await axios.get(
                "http://127.0.0.1:8000/auth/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUser(userRes.data);

            const dashboardRes = await axios.get(
                "http://127.0.0.1:8000/hr/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStats(dashboardRes.data);

            const jobsRes = await axios.get(
                "http://127.0.0.1:8000/hr/jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setJobs(jobsRes.data);

            const candidatesRes = await axios.get(
                "http://127.0.0.1:8000/hr/candidates",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCandidates(candidatesRes.data.candidates);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="hr-dashboard">

            <HrSidebar />

            <div className="hr-content">

                <div className="hr-header">

                    <div>

                        <h1>
                            Welcome back,
                            {" "}
                            {user.first_name}
                        </h1>

                        <p>
                            {user.company_name}
                        </p>

                    </div>

                </div>

                <HrStats stats={stats} />

                <div className="section">

                    <h2>
                        Publish New Job
                    </h2>

                    <CreateJob />

                </div>

                <div className="section">

                    <h2>
                        My Published Jobs
                    </h2>

                    <MyJobs />

                </div>

               <div className="section">

    <h2>Candidate Database</h2>

    <div
        style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
            gap: 20
        }}
    >

        {candidates.map((candidate) => (

            <div
                key={candidate.id}
                style={{
                    background: "white",
                    borderRadius: 15,
                    padding: 20,
                    boxShadow: "0 2px 10px rgba(0,0,0,.08)"
                }}
            >

                <h3>{candidate.name}</h3>

                <p><b>Profile:</b> {candidate.profile_title}</p>

                <p><b>Email:</b> {candidate.email}</p>

                <p><b>Education:</b> {candidate.education_level}</p>

                <p><b>Location:</b> {candidate.location}</p>

                <p><b>Skills:</b> {candidate.skills}</p>

            </div>

        ))}

    </div>

</div>

            </div>

        </div>

    );

}

export default HrDashboard;