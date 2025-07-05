import React, { useState } from 'react';
import '../LoginPage/LoginPage.css';

export default function ResetPasswordPage({ onBack }: { onBack: () => void }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setSuccess(true);
    // Here you would trigger the backend call to reset the password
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
      {/* Right Side: Reset Password Form */}
      <div className="login-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="login-vitalink-logo" />
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-label" style={{ fontWeight: 600, fontSize: 20, marginBottom: 16 }}>Reset Password</div>
          {success ? (
            <div style={{ marginBottom: 24, color: '#2e7d32' }}>
              Your password has been reset! You can now log in with your new password.
            </div>
          ) : (
            <>
              <label htmlFor="password" className="login-label">New password</label>
              <div className="login-input-group">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-input"
                  placeholder="Enter new password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <span className="login-eye-icon" onClick={() => setShowPassword(s => !s)} style={{cursor:'pointer'}}>&#128065;</span>
              </div>
              <label htmlFor="confirm" className="login-label">Confirm password</label>
              <div className="login-input-group">
                <input
                  id="confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className="login-input"
                  placeholder="Confirm new password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                />
                <span className="login-eye-icon" onClick={() => setShowConfirm(s => !s)} style={{cursor:'pointer'}}>&#128065;</span>
              </div>
              {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
              <button type="submit" className="login-btn" style={{ marginBottom: 8 }}>Reset Password</button>
            </>
          )}
          <button type="button" className="login-btn" style={{ background: '#eee', color: '#333' }} onClick={onBack}>Back to Login</button>
        </form>
      </div>
    </div>
  );
} 