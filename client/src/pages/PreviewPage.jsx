import React from "react";
import ContentDisplay from "../components/ContentDisplay";

const PreviewPage = ({ content, setContent, onPost }) => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-violet-100 via-white to-sky-100 px-4">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-full max-w-3xl animate-fadeIn">
        <h2 className="text-3xl md:text-4xl font-bold text-sky-600 text-center mb-4">
          📝 Review & Edit Your Post
        </h2>
        <p className="text-center text-gray-700 text-lg mb-8">
          Make any changes you'd like before posting to LinkedIn.
        </p>

        {/* ContentDisplay accepts post function */}
        <ContentDisplay content={content} setContent={setContent} />

        {/* Post to LinkedIn Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={onPost}
            className="bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition transform hover:brightness-110 hover:scale-105 focus:outline-none"
          >
            🚀 Post to LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewPage;
