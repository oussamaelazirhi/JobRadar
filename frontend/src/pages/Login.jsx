import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      if (res.data.role === "hr") {
        navigate("/hr-dashboard");
      } else {
        navigate("/candidate-dashboard");
      }

    } catch (err) {
      console.log(err);
      alert("Invalid credentials");
    }
  };

  
return (

<div
style={{
height:"100vh",
display:"flex",
background:"#EEF3FB"
}}
>

<div
style={{
flex:1,
background:"#2563EB",
color:"white",
display:"flex",
justifyContent:"center",
alignItems:"center",
padding:"60px"
}}
>

<div>

<h1 style={{fontSize:"48px"}}>

JobRadar

</h1>

<h2>

AI Recruitment Platform

</h2>

<p style={{marginTop:"40px"}}>

✔ AI Job Matching

</p>

<p>

✔ Smart CV Analysis

</p>

<p>

✔ Personalized Recommendations

</p>

</div>

</div>

<div
style={{
flex:1,
display:"flex",
justifyContent:"center",
alignItems:"center"
}}
>

<div
style={{
background:"white",
padding:"50px",
width:"420px",
borderRadius:"20px",
boxShadow:"0 15px 40px rgba(0,0,0,.1)"
}}
>

<h2>Welcome Back</h2>

<input

style={{
width:"100%",
padding:"15px",
marginTop:"20px",
borderRadius:"10px"
}}

type="email"

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>

<input

style={{
width:"100%",
padding:"15px",
marginTop:"15px",
borderRadius:"10px"
}}

type="password"

placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>

<button

style={{
width:"100%",
padding:"15px",
marginTop:"20px",
background:"#2563EB",
color:"white",
border:"none",
borderRadius:"10px",
cursor:"pointer"
}}

onClick={handleLogin}

>

Login

</button>

<p
style={{
marginTop:"20px",
textAlign:"center"
}}
>

Don't have an account?

</p>

<button

style={{
width:"100%",
padding:"12px",
borderRadius:"10px",
cursor:"pointer"
}}

onClick={()=>navigate("/signup")}

>

Create Account

</button>

</div>

</div>

</div>

 )
}

export default Login;