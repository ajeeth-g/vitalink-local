import React, { useState } from 'react';
import './LoginPage.css';
import { ScanLine, Eye, Mail, Phone } from 'lucide-react';

export default function LoginPage({ onRegister, onForgotPassword }: { onRegister: () => void, onForgotPassword: () => void }) {
  const [nin, setNin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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
      {/* Right Side: Login Form */}
      <div className="login-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="login-vitalink-logo" />
        <form className="login-form">
          <label htmlFor="nin" className="login-label">Your NIN (identification number)</label>
          <div className="login-input-group">
            <input id="nin" type="text" placeholder="07xx" className="login-input" value={nin} onChange={e => setNin(e.target.value)} />
            <span className="login-scan-icon"><ScanLine size={20} /></span>
          </div>
          <label htmlFor="password" className="login-label">Your password</label>
          <div className="login-input-group">
            <input id="password" type={showPassword ? 'text' : 'password'} placeholder="" className="login-input" value={password} onChange={e => setPassword(e.target.value)} />
            <span className="login-eye-icon" onClick={() => setShowPassword(s => !s)} style={{cursor:'pointer'}}><Eye size={20} /></span>
          </div>
          <div className="login-forgot-row">
            <span className="login-forgot-link" onClick={onForgotPassword} style={{cursor:'pointer', color:'#6c7a89', fontSize:13}}>Forgot your password?</span>
            <span style={{marginLeft:4, color:'#6c7a89', fontSize:13}}><span title="Reset your password">&#9432;</span></span>
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="login-register-link">Don't have an account yet? <span onClick={onRegister} style={{color:'#3b82f6', cursor:'pointer'}}>Create one!</span></div>
        <div className="register-social-icons">
          <span className="register-social-icon"><Mail size={22} /></span>
          <span className="register-social-icon"><img src="/google.svg" alt="Google" style={{width:22, height:22}} /></span>
          <span className="register-social-icon"><Phone size={22} /></span>
        </div>
      </div>
    </div>
  );
} 