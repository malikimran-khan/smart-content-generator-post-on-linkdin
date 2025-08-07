import React from "react";
import TopicInput from "../components/TopicInput";

const HomePage = ({ topic, setTopic, onGenerate }) => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-sky-100 via-white to-violet-200 px-4">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-2xl animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-violet-700 text-center mb-4">
          🚀 AI LinkedIn Post Generator
        </h1>
        <p className="text-center text-gray-700 text-lg mb-8">
          Create professional LinkedIn posts in seconds using AI. Just enter a topic and go!
        </p>
        
        {/* Input & Button section */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <input
            type="text"
            placeholder="Enter your topic here..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex-grow px-5 py-3 text-lg rounded-full border-2 border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500 transition duration-300 ease-in-out shadow-sm w-full sm:w-auto"
          />
          <button
            onClick={onGenerate}
            className="bg-gradient-to-r from-violet-500 to-sky-500 hover:from-sky-500 hover:to-violet-500 text-white font-semibold text-lg px-6 py-3 rounded-full transition-transform transform hover:scale-105 shadow-md hover:shadow-xl duration-300"
          >
            Generate Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
