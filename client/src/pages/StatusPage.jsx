import React from "react";
import { useNavigate } from "react-router-dom";
import StatusDisplay from "../components/StatusDisplay";

const StatusPage = ({ status }) => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-100 via-white to-emerald-100 px-4">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-xl rounded-3xl p-10 w-full max-w-2xl text-center animate-fadeIn">
        <h2 className="text-3xl md:text-4xl font-bold text-emerald-600 mb-6">
          ✅ Submission Status
        </h2>

        <StatusDisplay status={status} />

        <button
          onClick={handleGoHome}
          className="mt-8 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition transform hover:scale-105 hover:brightness-110 focus:outline-none"
        >
          ⬅️ Go to Home
        </button>
      </div>
    </div>
  );
};

export default StatusPage;
