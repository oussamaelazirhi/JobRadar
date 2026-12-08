import "../../styles/jobs.css";

function CandidateJobCard({ job, onApply }) {

    return (

        <div className="job-card">

            <div className="job-header">

                <h3>{job.title}</h3>

                <span className="company">

                    {job.company}

                </span>

            </div>

            <p className="location">

                📍 {job.location || "Remote"}

            </p>

            <p className="desc">

                {job.ai_explanation
                    ? job.ai_explanation.slice(0, 120)
                    : "No AI explanation available"}

            </p>

            <div className="score">

                🤖 AI Match

                <span>

                    {job.ai_score}%

                </span>

            </div>

           <div className="buttons">

<button
className="btn internal"
onClick={()=>onApply(job.id)}
>

Apply

</button>

<a

href={job.apply_url}

target="_blank"

rel="noreferrer"

className="btn external"

>

View Offer

</a>

</div>

        </div>

    );

}

export default CandidateJobCard;