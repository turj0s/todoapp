
import React, { useState } from 'react';

interface SignUpProps {
  onSignUp: (data: { name: string, email: string }) => void;
  onGoToLogin: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignUp, onGoToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      onSignUp({ name, email });
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen p-4 md:p-8 space-y-4 md:space-y-0 md:space-x-8 bg-white">
      <div className="hidden md:flex flex-1 bg-black rounded-3xl p-8 relative flex-col justify-between overflow-hidden">
        <h1 className="text-white text-4xl font-bold">Organic<br />Mind</h1>
        <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-64 h-64 bg-[#fbbf24] rounded-full blur-[100px] opacity-20"></div>
            <div className="absolute text-white/50 text-sm font-black uppercase tracking-widest">Join the Mind</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-md mx-auto">
        <h2 className="text-4xl font-bold mb-8">Create Account</h2>
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Full Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#fbbf24]" 
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#fbbf24]" 
              placeholder="john@example.com"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-all shadow-xl shadow-black/10"
          >
            Sign Up
          </button>
        </form>
        <div className="mt-8 flex flex-col items-center space-y-4 w-full">
          <div className="h-[1px] w-full bg-gray-200"></div>
          <p className="text-gray-500">
            Already have an account? <span onClick={onGoToLogin} className="font-semibold text-black cursor-pointer hover:underline">Log in</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
