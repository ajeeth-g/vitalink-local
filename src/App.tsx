import { useState } from 'react';
import OnboardingPage from './OnboardingPage';
import RegisterPage from './RegisterPage';

export default function App() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div style={{width:'100vw' ,height:'100vh'}}>
      {showRegister ? (
        <RegisterPage />
      ) : (
        <OnboardingPage onNext={() => setShowRegister(true)} />
      )}
    </div>
  );
}
