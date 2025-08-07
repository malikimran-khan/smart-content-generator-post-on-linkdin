// src/config.js
let backendUrl = "http://localhost:5000";

if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_BACKEND_URL) {
  backendUrl = import.meta.env.VITE_BACKEND_URL;
}

export default backendUrl;
