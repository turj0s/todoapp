
import React from 'react';

interface LoginProps {
  onLogin: () => void;
  onGoToSignUp: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToSignUp }) => {
  return (
    <div className="flex flex-col md:flex-row h-screen p-4 md:p-8 space-y-4 md:space-y-0 md:space-x-8 bg-white">
      {/* Left Design Card (Reused) */}
      <div className="hidden md:flex flex-1 bg-black rounded-3xl p-8 relative flex-col justify-between overflow-hidden">
        <h1 className="text-white text-4xl font-bold">Organic<br />Mind</h1>
        <div className="relative w-full h-full flex items-center justify-center scale-110">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-80">
              <circle cx="100" cy="100" r="40" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="0.5" />
              <path d="M50 120 Q 80 80, 110 120 T 170 120" stroke="white" fill="transparent" strokeWidth="2" />
              <path d="M40 80 Q 70 40, 90 80" stroke="white" fill="transparent" strokeDasharray="5,5" />
              <circle cx="80" cy="60" r="15" fill="#fbbf24" />
              <path d="M120 150 Q 150 180, 180 140" fill="#f87171" />
            </svg>
        </div>
      </div>

      {/* Right Login Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-md mx-auto">
        <h2 className="text-4xl font-bold mb-8">Sign in</h2>
        <button 
          onClick={onLogin}
          className="w-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-gray-800 font-medium py-3 px-8 rounded-xl flex items-center justify-center space-x-3 transition-all"
        >
          <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-6 h-6" />
          <span>Google</span>
        </button>
        <div className="mt-8 flex flex-col items-center space-y-4 w-full">
          <div className="h-[1px] w-full bg-gray-200"></div>
          <p className="text-gray-500">
            Don't have an account? <span onClick={onGoToSignUp} className="font-semibold text-black cursor-pointer hover:underline">Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
