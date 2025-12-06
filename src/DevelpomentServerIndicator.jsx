import React from "react";

const DevelpomentServerIndicator = () => {
  return (
    <>
      <div
        className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 
  bg-white/80 backdrop-blur-md border border-green-500 rounded-xl shadow-lg"
      >
        <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
        <span className="text-sm font-semibold text-green-700">
          Development Server
        </span>
      </div>
    </>
  );
};

export default DevelpomentServerIndicator;
