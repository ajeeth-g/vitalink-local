import { useState } from 'react';
import { User, Lock } from 'lucide-react';
import './LoginPage.css';

const VERSION = '1.0.0';

const TABS = [
  { label: 'Doctors', value: 'doctor' },
  { label: 'Patients', value: 'patient' },
];

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('doctor');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [touched, setTouched] = useState({ username: false, password: false });

  const isValid = username.trim() && password.trim();

  return (
    <div className="login-root">
      <div className="login-illustration">
        {/* Placeholder illustration */}
        <img src='./159.jpg' alt="Login Illustration" style={{width:'50vw'}} />
      </div>
      <div className="login-form-container">
        <div className="login-logo">V</div>
        <div className="login-title">Vitalink</div>
        <div className="login-tabs">
          {TABS.map(tab => (
            <button
              key={tab.value}
              className={`login-tab${activeTab === tab.value ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.value)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>
        <form className="login-form" onSubmit={e => e.preventDefault()}>
          <div className="login-input-group">
            <input
              type="text"
              placeholder="Username*"
              value={username}
              onChange={e => setUsername(e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, username: true }))}
              className={touched.username && !username.trim() ? 'invalid' : ''}
              autoComplete="username"
            />
            <span className="login-input-icon" role="img" aria-label="user"><User size={20} /></span>
          </div>
          <div className="login-input-group">
            <input
              type="password"
              placeholder="Password*"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, password: true }))}
              className={touched.password && !password.trim() ? 'invalid' : ''}
              autoComplete="current-password"
            />
            <span className="login-input-icon" role="img" aria-label="lock"><Lock size={20} /></span>
          </div>
          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>
          <button
            className="login-btn"
            type="submit"
            disabled={!isValid}
          >
            Login
          </button>
        </form>
        <div className="login-links">
          <span>Need an account? <a href="#">Sign Up</a></span>
          <a href="#" className="terms">Terms & Conditions</a>
        </div>
        <div className="login-version">Version {VERSION}</div>
      </div>
    </div>
  );
} 