import { useState } from "react";

export default function App() {
  const [topic, setTopic] = useState("");
  const [script, setScript] = useState("");
  const [video, setVideo] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!topic) return;

    setLoading(true);
    setScript("");
    setVideo("");

    try {
      const res = await fetch("http://localhost:3000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      setScript(data.script);

      // reload video every time
      setVideo(data.video + "?t=" + Date.now());

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🎬 AI Learning Video Generator</h1>

      <div className="inputBox">
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter topic (e.g. Integration)"
        />
        <button onClick={generate}>Generate</button>
      </div>

      {loading && <p className="loading">⏳ Generating...</p>}

      {script && (
        <div className="card">
          <h2>📜 Script</h2>
          <pre>{script}</pre>
        </div>
      )}

      {video && (
        <div className="card">
          <h2>🎥 Video</h2>
          <video src={video} controls autoPlay />
        </div>
      )}
    </div>
  );
}