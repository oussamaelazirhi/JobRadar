import { useState, useEffect } from "react";

import CandidateSidebar from "../components/candidate/CandidateSidebar";
import CandidateHeader from "../components/candidate/CandidateHeader";
import CandidateStats from "../components/candidate/CandidateStats";
import CandidateProfileCard from "../components/candidate/CandidateProfileCard";
import CandidateJobs from "../components/candidate/CandidateJobs";
import CandidateApplications from "../components/candidate/CandidateApplications";
import CandidateCoach from "../components/candidate/CandidateCoach";
import CandidateSkills from "../components/candidate/CandidateSkills";

import "../styles/dashboard.css";

function CandidateDashboard() {

    const [user, setUser] = useState({});

    const token = localStorage.getItem("token");

    const [activePage, setActivePage] = useState("dashboard");
    useEffect(() => {

        fetch("http://127.0.0.1:8000/auth/me", {

            headers: {
                Authorization: `Bearer ${token}`
            }

        })

        .then(res => res.json())

        .then(data => {

            console.log(data);

            setUser(data);

        });

    }, []);

    return (

    <div className="dashboard">
  
        <CandidateSidebar
    activePage={activePage}
    setActivePage={setActivePage}
/>

        <div className="dashboard-content">

           <CandidateHeader user={user} />

{
    activePage === "dashboard" && (
        <>
            <CandidateStats />
            <CandidateProfileCard user={user} />
            <CandidateSkills user={user} />
        </>
    )
}

{
    activePage === "jobs" && (
        <CandidateJobs />
    )
}

{
    activePage === "applications" && (
       <CandidateApplications />
    )
}

{
    activePage === "profile" && (
        <CandidateProfileCard user={user} />
    )
}

{
    activePage === "coach" && (
        <CandidateCoach />
    )
}

{/* {
    activePage === "notifications" && (
        <h2>Notifications</h2>
    )
} */}



            {/* <CandidateJobs /> */}

        </div>

    </div>

);        

}

export default CandidateDashboard;