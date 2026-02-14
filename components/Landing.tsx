
import React from 'react';

interface LandingProps {
  onGetStarted: () => void;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col md:flex-row h-screen p-4 md:p-8 space-y-4 md:space-y-0 md:space-x-8 bg-white">
      {/* Left Design Card */}
      <div className="flex-1 bg-black rounded-3xl p-8 relative flex flex-col justify-between overflow-hidden">
        <h1 className="text-white text-4xl font-bold">Organic<br />Mind</h1>
        <div className="relative w-full h-full flex items-center justify-center">
            {/* Animated Blob-like shapes based on design */}
            <div className="relative w-64 h-64 scale-125">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/20"></div>
               <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-white rounded-full shadow-lg"></div>
               <div className="absolute bottom-1/4 right-1/4 w-20 h-20 bg-[#fbbf24] rounded-tr-[50%] rounded-bl-[50%] rounded-br-[20%] rotate-12"></div>
               <div className="absolute bottom-1/3 left-1/3 w-16 h-16 bg-[#fb923c] rounded-full"></div>
            </div>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center md:text-left md:items-start max-w-xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">Productive Mind</h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          With only the features you need, Organic Mind is customized for individuals seeking a stress-free way to stay focused on their goals, projects, and tasks.
        </p>
        <button 
          onClick={onGetStarted}
          className="w-full md:w-auto bg-[#fbbf24] hover:bg-[#f59e0b] text-black font-semibold py-4 px-12 rounded-2xl transition-all duration-300 transform hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Landing;
