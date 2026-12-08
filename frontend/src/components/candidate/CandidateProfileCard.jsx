import { useState } from "react";
import axios from "axios";

import {
MapPin,
GraduationCap,
FileText
} from "lucide-react";

import "../../styles/dashboard.css";

function CandidateProfileCard({user}){

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const uploadCV = async () => {

    if (!file) {

        alert("Please choose a PDF.");

        return;

    }

    const formData = new FormData();

    formData.append("file", file);

    try{

        setLoading(true);

        await axios.post(

            "http://127.0.0.1:8000/cv/upload",

            formData,

            {

                headers:{

                    Authorization:`Bearer ${token}`,

                    "Content-Type":"multipart/form-data"

                }

            }

        );

        alert("✅ CV uploaded successfully.");

        window.location.reload();

    }

    catch(err){

        console.log(err);

        alert("Upload failed.");

    }

    finally{

        setLoading(false);

    }

}

return(

<div className="profile-card">

<div className="profile-left">

<div className="avatar">

{user?.first_name?.charAt(0)}

</div>

<div>

<div className="profile-name">

{user?.first_name} {user?.last_name}

</div>

<div className="profile-title">

{user?.profile_title || "No profile title"}

</div>


<div className="profile-info">

<span>

<MapPin size={16}/>

{" "}
{user?.location || "Unknown"}

</span>

<span>

<GraduationCap size={16}/>

{" "}
{user?.education_level || "Not specified"}

</span>

<span>

<FileText size={16}/>

{" "}
CV Uploaded

</span>

</div>

</div>

</div>

<div className="profile-actions">

<input

type="file"

accept=".pdf"

onChange={(e)=>setFile(e.target.files[0])}

/>

<button

className="btn-secondary"

onClick={uploadCV}

>

{

loading

?

"Uploading..."

:

"Upload CV"

}

</button>



</div>

</div>


)

}

export default CandidateProfileCard;