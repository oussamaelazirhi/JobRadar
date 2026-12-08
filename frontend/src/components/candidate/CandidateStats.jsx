import { useEffect, useState } from "react";
import axios from "axios";

import {
    Briefcase,
    FileText,
    Brain,
    Sparkles
} from "lucide-react";

import "../../styles/dashboard.css";

function CandidateStats() {

    const [stats, setStats] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {

        fetchStats();

    }, []);

    const fetchStats = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/candidate/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStats(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    if (!stats)
        return null;

    const cards = [

        {

            title: "Matching Jobs",

            value: stats.matching_jobs,

            icon: <Briefcase size={30} />

        },

        {

            title: "Applications",

            value: stats.applications,

            icon: <FileText size={30} />

        },

        {

            title: "AI Score",

            value: `${stats.average_ai_score}%`,

            icon: <Brain size={30} />

        },

        {
    title:"Skills Detected",
    value:stats.skills_detected,
    icon:<Sparkles size={30}/>
}

    ];

    return (

        <div className="stats-grid">

            {

                cards.map((item, index) => (

                    <div
                        key={index}
                        className="stat-card"
                    >

                        <div className="stat-icon">

                            {item.icon}

                        </div>

                        <div className="stat-title">

                            {item.title}

                        </div>

                        <div className="stat-value">

                            {item.value}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default CandidateStats;