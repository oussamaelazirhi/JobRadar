import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function JobApplications() {

    const { id } = useParams();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {

        try {

            setLoading(true);

            const res = await axios.get(
                `http://127.0.0.1:8000/hr/jobs/${id}/applications`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setApplications(res.data);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }
    };

    if (loading) {
        return (
            <div style={{ padding: 20 }}>
                ⏳ Loading applications...
            </div>
        );
    }

    return (

        <div style={{ padding: 20 }}>

            <h2 style={{ marginBottom: 20 }}>
                📄 Job Applications
            </h2>

            {applications.length === 0 ? (
                <p>No applications yet.</p>
            ) : (

                applications.map((app) => (

                    <div
                        key={app.candidate_id}
                        style={{
                            background: "white",
                            marginBottom: 20,
                            padding: 20,
                            borderRadius: 10,
                            boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
                        }}
                    >

                        <h3>
                            {app.candidate_name}
                        </h3>

                        <p>
                            <b>Email:</b> {app.email}
                        </p>

                        <p>
                            <b>AI Score:</b>{" "}
                            <span style={{ color: "#2563eb", fontWeight: "bold" }}>
                                {app.ai_score}%
                            </span>
                        </p>

                        <p>
                            <b>Status:</b> {app.status}
                        </p>

                        <hr />

                        <p>
                            <b>AI Explanation</b>
                        </p>

                        <p style={{ color: "#555" }}>
                            {app.reasoning}
                        </p>

                    </div>

                ))

            )}

        </div>

    );
}

export default JobApplications;