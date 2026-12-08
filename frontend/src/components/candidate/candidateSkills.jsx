import "../../styles/dashboard.css";

function CandidateSkills({ user }) {

    const skills = user?.skills
        ? user.skills.split(",").filter(s => s.trim() !== "")
        : [];

    return (

        <div className="skills-card">

            <div className="skills-header">

                <h2>🧠 AI Detected Skills</h2>

                <div className="skills-count">

                    {skills.length} Skills

                </div>

            </div>

            <div className="skills-list">

                {

                    skills.length > 0 ?

                    skills.map((skill,index)=>(

                        <span
                            key={index}
                            className="skill-badge"
                        >
                            {skill.trim()}
                        </span>

                    ))

                    :

                    <p>No skills detected</p>

                }

            </div>

        </div>

    );

}

export default CandidateSkills;