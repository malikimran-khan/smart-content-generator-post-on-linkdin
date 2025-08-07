import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PreviewPage from "./pages/PreviewPage";
import StatusPage from "./pages/StatusPage";
import backendUrl from "./config"; // ✅ Import from config file

const App = () => {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!topic.trim()) return alert("Please enter a topic.");
    setStatus("Generating...");

    try {
      const res = await fetch(`${backendUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      setContent(data.content);
      setStatus("Generated successfully.");
      navigate("/preview");
    } catch (err) {
      console.error(err);
      setStatus("Failed to generate.");
      navigate("/status");
    }
  };

  const handlePost = async () => {
    if (!content.trim()) return alert("Nothing to post.");
    setStatus("Posting to LinkedIn...");

    try {
      const res = await fetch(`${backendUrl}/api/post`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, content }),
      });
      const data = await res.json();
      setStatus(data.status || "Posted.");
    } catch (err) {
      console.error(err);
      setStatus("Post failed.");
    }

    navigate("/status");
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage topic={topic} setTopic={setTopic} onGenerate={handleGenerate} />} />
      <Route path="/preview" element={<PreviewPage content={content} setContent={setContent} onPost={handlePost} />} />
      <Route path="/status" element={<StatusPage status={status} />} />
    </Routes>
  );
};

export default App;
