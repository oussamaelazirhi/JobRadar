import { useEffect, useState } from "react";
import axios from "axios";

import {
    Briefcase,
    FileText,
    Users,
    Brain
} from "lucide-react";

import "../../styles/dashboard.css";

function HrStats() {

    const [stats, setStats] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {

        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/hr/dashboard",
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

    if (!stats) return null;

    const cards = [

        {
            title: "Published Jobs",
            value: stats.published_jobs,
            icon: <Briefcase size={30}/>
        },

        {
            title: "Applications",
            value: stats.applications,
            icon: <FileText size={30}/>
        },

        {
            title: "Candidates",
            value: stats.candidates,
            icon: <Users size={30}/>
        },

        {
            title: "AI Matches",
            value: stats.ai_matches,
            icon: <Brain size={30}/>
        }

    ];

    return (

        <div className="stats-grid">

            {

                cards.map((card,index)=>(

                    <div
                        key={index}
                        className="stat-card"
                    >

                        <div className="stat-icon">

                            {card.icon}

                        </div>

                        <div className="stat-title">

                            {card.title}

                        </div>

                        <div className="stat-value">

                            {card.value}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default HrStats;