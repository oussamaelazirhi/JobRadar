import { useState } from "react";
import axios from "axios";

function UploadCV() {

  const [file, setFile] = useState(null);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {

    if (!file) {
      alert("Choisis un fichier PDF");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/cv/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setResponse(res.data);

    } catch (err) {
      console.log(err);
      setResponse({ error: "Upload failed" });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Upload CV</h1>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>
        {loading ? "Uploading..." : "Upload CV"}
      </button>

      <hr />

      {response && (
        <pre>
          {JSON.stringify(response, null, 2)}
        </pre>
      )}

    </div>
  );
}

export default UploadCV;