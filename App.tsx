
import React, { useState } from 'react';
import Landing from './components/Landing';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';

enum AuthStep {
  LANDING,
  LOGIN,
  SIGNUP,
  DASHBOARD
}

export default function App() {
  const [step, setStep] = useState<AuthStep>(AuthStep.LANDING);
  const [user, setUser] = useState<any>(null);

  const handleGetStarted = () => setStep(AuthStep.LOGIN);
  
  const handleLogin = (userInfo: any) => {
    setUser(userInfo);
    setStep(AuthStep.DASHBOARD);
  };

  const handleGoToSignUp = () => setStep(AuthStep.SIGNUP);
  const handleGoToLogin = () => setStep(AuthStep.LOGIN);

  const handleSignOut = () => {
    setUser(null);
    setStep(AuthStep.LANDING);
  };

  return (
    <div className="min-h-screen transition-all duration-500 ease-in-out">
      {step === AuthStep.LANDING && (
        <Landing onGetStarted={handleGetStarted} />
      )}
      {step === AuthStep.LOGIN && (
        <Login 
          onLogin={() => handleLogin({ name: 'Guest User', email: 'guest@organic.mind' })} 
          onGoToSignUp={handleGoToSignUp}
        />
      )}
      {step === AuthStep.SIGNUP && (
        <SignUp 
          onSignUp={(data) => handleLogin({ name: data.name, email: data.email })}
          onGoToLogin={handleGoToLogin}
        />
      )}
      {step === AuthStep.DASHBOARD && (
        <Dashboard user={user} onSignOut={handleSignOut} />
      )}
    </div>
  );
}
