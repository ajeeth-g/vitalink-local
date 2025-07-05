import React, { useState } from 'react';
import '../LoginPage/LoginPage.css';

export default function ForgotPasswordPage({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    // Here you would trigger the backend call to send the reset link
  };

  return (
    <div className="login-root custom-login-root">
      {/* Left Side: Terms and Welcome */}
      <div className="login-left-panel">
        <div className="login-terms-title">Terms and Conditions</div>
        <div className="login-welcome-card">
          <div className="login-welcome-title">Welcome to VitalLink!</div>
          <div className="login-welcome-desc">
            Your personal health management assistant.<br/>
            Quickly access your medical records and recommendations.<br/><br/>
            Press "Next" to learn more!
          </div>
          <div className="login-progress-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <button className="login-next-btn">Next</button>
        </div>
      </div>
      {/* Right Side: Forgot Password Form */}
      <div className="login-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="login-vitalink-logo" />
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-label" style={{ fontWeight: 600, fontSize: 20, marginBottom: 16 }}>Forgot Password?</div>
          {submitted ? (
            <div style={{ marginBottom: 24, color: '#2e7d32' }}>
              If an account with that email exists, a reset link has been sent.
            </div>
          ) : (
            <>
              <label htmlFor="email" className="login-label">Enter your email address</label>
              <input
                id="email"
                type="email"
                className="login-input"
                placeholder="you@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ marginBottom: 8 }}
              />
              {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
              <button type="submit" className="login-btn" style={{ marginBottom: 8 }}>Send Reset Link</button>
            </>
          )}
          <button type="button" className="login-btn" style={{ background: '#eee', color: '#333' }} onClick={onBack}>Back to Login</button>
        </form>
      </div>
    </div>
  );
} 