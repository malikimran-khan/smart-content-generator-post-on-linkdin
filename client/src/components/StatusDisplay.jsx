import React from "react";

const StatusDisplay = ({ status }) => {
  return status ? <p><strong>Status:</strong> {status}</p> : null;
};

export default StatusDisplay;
