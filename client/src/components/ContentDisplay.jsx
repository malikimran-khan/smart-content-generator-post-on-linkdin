import React from "react";

const ContentDisplay = ({ content, setContent, onPost }) => {
  if (!content) return null;

  return (
    <div style={{ marginBottom: 20 }}>
      <label>Generated Content:</label><br />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
        style={{ width: "100%", padding: "10px", marginTop: 5 }}
      />
      <button onClick={onPost} style={{ marginTop: 10, padding: "10px 20px" }}>
        Post to LinkedIn
      </button>
    </div>
  );
};

export default ContentDisplay;
