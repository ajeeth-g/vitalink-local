import { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import ResetPasswordPage from './ResetPasswordPage';

export default function App() {
  const [page, setPage] = useState<'login' | 'register' | 'forgot' | 'reset'>('login');

  return (
    <div style={{width:'100vw' ,height:'100vh'}}>
      {page === 'login' && (
        <LoginPage
          onRegister={() => setPage('register')}
          onForgotPassword={() => setPage('reset')}
        />
      )}
      {page === 'register' && (
        <RegisterPage />
      )}
      {page === 'forgot' && (
        <ForgotPasswordPage onBack={() => setPage('login')} />
      )}
      {page === 'reset' && (
        <ResetPasswordPage onBack={() => setPage('login')} />
      )}
    </div>
  );
}
  