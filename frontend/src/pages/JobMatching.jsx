import { useState } from "react";
import axios from "axios";

function JobMatching() {

  const [description, setDescription] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleMatch = async () => {

    try {

      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/jobs/match",
        {
          description: description
        }
      );

      setResults(res.data.matches);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>AI Job Matching</h1>

      <textarea
        rows="8"
        cols="60"
        placeholder="Enter job description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleMatch}>
        {loading ? "Matching..." : "Run Matching"}
      </button>

      <hr />

      {results.map((item, index) => (

        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "10px"
          }}
        >

          <h3>{item.cv_id}</h3>

          <p>
            <strong>Similarity:</strong>
            {" "}
            {item.similarity_score}
          </p>

          <p>
            <strong>Preview:</strong>
          </p>

          <p>{item.preview}</p>

          <hr />

          <p>
            <strong>AI Analysis:</strong>
          </p>

          <p>{item.ai_analysis}</p>

        </div>
      ))}

    </div>
  );
}

export default JobMatching;