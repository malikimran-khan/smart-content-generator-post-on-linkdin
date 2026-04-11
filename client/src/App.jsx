import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PreviewPage from "./pages/PreviewPage";
import StatusPage from "./pages/StatusPage";
import Layout from "./components/Layout";
import backendUrl from "./config";

const App = () => {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!topic.trim()) return alert("Please enter a topic.");
    setStatus("Generating content with AI...");
    navigate("/status"); // Go to status page immediately to show loader

    try {
      const res = await fetch(`${backendUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      
      if (res.ok) {
        setContent(data.content);
        setStatus("Content generated successfully.");
        // Short delay to show success before moving to preview
        setTimeout(() => navigate("/preview"), 1000);
      } else {
        throw new Error(data.error || "Generation failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("Failed to generate content. Please try again.");
    }
  };

  const handlePost = async () => {
    if (!content.trim()) return alert("Nothing to post.");
    setStatus("Posting to LinkedIn via Puppeteer...");
    navigate("/status");

    try {
      const res = await fetch(`${backendUrl}/api/post`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, content }),
      });
      const data = await res.json();
      setStatus(data.status || "Successfully posted to LinkedIn!");
    } catch (err) {
      console.error(err);
      setStatus("Post failed. Check server logs for details.");
    }
  };

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage topic={topic} setTopic={setTopic} onGenerate={handleGenerate} />} />
        <Route path="/preview" element={<PreviewPage content={content} setContent={setContent} onPost={handlePost} />} />
        <Route path="/status" element={<StatusPage status={status} />} />
      </Routes>
    </Layout>
  );
};

export default App;
