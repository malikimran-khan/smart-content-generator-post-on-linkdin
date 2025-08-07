import React from "react";

const TopicInput = ({ topic, setTopic, onGenerate }) => {
  return (
    <div style={{ marginBottom: 20 }}>
      <label>Enter a topic or keywords:</label><br />
      <input
        type="text"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="e.g. Benefits of remote work"
        style={{ width: "60%", padding: "8px", marginTop: 5 }}
      />
      <button onClick={onGenerate} style={{ marginLeft: 10, padding: "8px 16px" }}>
        Generate
      </button>
    </div>
  );
};

export default TopicInput;
