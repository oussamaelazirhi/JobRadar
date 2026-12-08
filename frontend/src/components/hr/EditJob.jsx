import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditJob() {

    const { id } = useParams();

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [form, setForm] = useState({

        title:"",
        description:"",
        skills:"",
        location:"",
        salary:""

    });

    useEffect(()=>{

        loadJob();

    },[]);

    const loadJob = async()=>{

        const res = await axios.get(

            `http://127.0.0.1:8000/hr/jobs/${id}`,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        setForm(res.data);

    };

    const saveJob = async()=>{

        await axios.put(

            `http://127.0.0.1:8000/hr/jobs/${id}`,

            form,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        alert("Job updated.");

        navigate("/hr-dashboard");

    };

    return(

        <div style={{padding:40}}>

            <h2>Edit Job</h2>

            <input

                placeholder="Title"

                value={form.title}

                onChange={(e)=>

                    setForm({...form,title:e.target.value})

                }

            />

            <br/><br/>

            <textarea

                placeholder="Description"

                value={form.description}

                onChange={(e)=>

                    setForm({...form,description:e.target.value})

                }

            />

            <br/><br/>

            <input

                placeholder="Skills"

                value={form.skills}

                onChange={(e)=>

                    setForm({...form,skills:e.target.value})

                }

            />

            <br/><br/>

            <input

                placeholder="Location"

                value={form.location}

                onChange={(e)=>

                    setForm({...form,location:e.target.value})

                }

            />

            <br/><br/>

            <input

                placeholder="Salary"

                value={form.salary}

                onChange={(e)=>

                    setForm({...form,salary:e.target.value})

                }

            />

            <br/><br/>

            <button onClick={saveJob}>

                Save Changes

            </button>

        </div>

    );

}

export default EditJob;