import { useState } from "react";
import axios from "axios";

function CandidateCoach(){

const[token]=useState(localStorage.getItem("token"));

const[question,setQuestion]=useState("");

const[answer,setAnswer]=useState("");

const sendQuestion=async()=>{

const res=await axios.post(

"http://127.0.0.1:8000/coach/chat",

{

question

},

{

headers:{

Authorization:`Bearer ${token}`

}

}

);

setAnswer(res.data.answer);

};

return(

<div style={{padding:30}}>


<h2
    style={{
        color:"#0F172A",
        fontSize:"28px",
        fontWeight:"700",
        marginBottom:"20px"
    }}
>
    🤖 AI Career Coach
</h2>

<textarea

rows={6}

style={{

width:"100%",

padding:15

}}

placeholder="Ask anything..."

value={question}

onChange={(e)=>setQuestion(e.target.value)}

/>

<br/><br/>

<button

onClick={sendQuestion}

>

Ask AI

</button>

<br/><br/>

<div

style={{

background:"#fff",

padding:20,

borderRadius:10

}}

>

{answer}

</div>

</div>

)

}

export default CandidateCoach;