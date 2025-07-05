import { useState } from 'react';
import LoginPage from './components/Auth/LoginPage/LoginPage';
import RegisterPage from './components/Auth/RegisterPage/RegisterPage';
import ForgotPasswordPage from './components/Auth/ForgotPasswordPage/ForgotPasswordPage';
import ResetPasswordPage from './components/Auth/ResetPasswordPage/ResetPasswordPage';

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
  