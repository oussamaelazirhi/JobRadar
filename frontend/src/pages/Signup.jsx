import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        role: "candidate",
        company_name: "",
        education_level: "",
        location: "",
        profile_title: ""
    });

    const handleSignup = async () => {

        try {

            await axios.post(
                "http://127.0.0.1:8000/auth/signup",
                form
            );

            alert("✅ Account created successfully!");

            navigate("/");

        } catch (err) {

            console.log(err);

            alert("Signup failed");

        }

    };

    const inputStyle = {
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
        marginTop: "12px",
        fontSize: "15px",
        boxSizing: "border-box"
    };

    return (

        <div
            style={{
                height: "100vh",
                display: "flex",
                background: "#EEF3FB"
            }}
        >

            {/* LEFT */}

            <div
                style={{
                    flex: 1,
                    background: "#2563EB",
                    color: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "60px"
                }}
            >

                <div>

                    <h1
                        style={{
                            fontSize: "52px",
                            marginBottom: "10px"
                        }}
                    >
                        JobRadar
                    </h1>

                    <h2
                        style={{
                            fontWeight: "400"
                        }}
                    >
                        AI Recruitment Platform
                    </h2>

                    <div
                        style={{
                            marginTop: "45px",
                            fontSize: "18px",
                            lineHeight: "40px"
                        }}
                    >

                        <p>✔ Create your professional profile</p>

                        <p>✔ AI CV Analysis</p>

                        <p>✔ Personalized Job Matching</p>

                        <p>✔ Smart Career Recommendations</p>

                    </div>

                </div>

            </div>

            {/* RIGHT */}

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >

                <div
                    style={{
                        width: "520px",
                        background: "white",
                        padding: "40px",
                        borderRadius: "20px",
                        boxShadow: "0 15px 40px rgba(0,0,0,.08)"
                    }}
                >

                    <h2
                        style={{
                            textAlign: "center",
                            marginBottom: "20px",
                            color: "#1F2937"
                        }}
                    >
                        Create your account
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "12px"
                        }}
                    >

                        <input
                            style={inputStyle}
                            placeholder="First Name"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    first_name: e.target.value
                                })
                            }
                        />

                        <input
                            style={inputStyle}
                            placeholder="Last Name"
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    last_name: e.target.value
                                })
                            }
                        />

                    </div>

                    <input
                        style={inputStyle}
                        type="email"
                        placeholder="Email"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                email: e.target.value
                            })
                        }
                    />

                    <input
                        style={inputStyle}
                        type="password"
                        placeholder="Password"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password: e.target.value
                            })
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Profile Title"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                profile_title: e.target.value
                            })
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Education Level"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                education_level: e.target.value
                            })
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Location"
                        onChange={(e) =>
                            setForm({
                                ...form,
                                location: e.target.value
                            })
                        }
                    />

                    <select
                        style={inputStyle}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                role: e.target.value
                            })
                        }
                    >

                        <option value="candidate">

                            Candidate

                        </option>

                        <option value="hr">

                            HR Recruiter

                        </option>

                    </select>

                    {

                        form.role === "hr" && (

                            <input
                                style={inputStyle}
                                placeholder="Company Name"
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        company_name: e.target.value
                                    })
                                }
                            />

                        )

                    }

                    <button
                        onClick={handleSignup}
                        style={{
                            width: "100%",
                            padding: "15px",
                            marginTop: "25px",
                            background: "#2563EB",
                            color: "white",
                            border: "none",
                            borderRadius: "10px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            cursor: "pointer"
                        }}
                    >
                        Create Account
                    </button>

                    <p
                        style={{
                            marginTop: "20px",
                            textAlign: "center",
                            color: "#6B7280"
                        }}
                    >
                        Already have an account?
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        style={{
                            width: "100%",
                            padding: "14px",
                            borderRadius: "10px",
                            border: "1px solid #2563EB",
                            background: "white",
                            color: "#2563EB",
                            fontWeight: "600",
                            cursor: "pointer"
                        }}
                    >
                        Back to Login
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Signup;