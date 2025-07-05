import './RegisterPage.css';
import { ScanLine, Eye, Mail, Phone } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="register-root custom-register-root">
      {/* Left Side: Terms and Welcome */}
      <div className="register-left-panel">
        <div className="register-terms-title">Terms and Conditions</div>
        <div className="register-welcome-card">
          <div className="register-welcome-title">Welcome to VitalLink!</div>
          <div className="register-welcome-desc">
            Your personal health management assistant.<br/>
            Quickly access your medical records and recommendations.<br/><br/>
            Press "Next" to learn more!
          </div>
          <div className="register-progress-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <button className="register-next-btn">Next</button>
        </div>
      </div>
      {/* Right Side: Logo, Registration Form */}
      <div className="register-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="register-vitalink-logo" />
        <form className="register-form">
          <label htmlFor="contact" className="register-label">Email or Phone Number</label>
          <div className="register-input-group">
            <input id="contact" type="text" placeholder="you@email.com or 07xx" className="register-input" />
            <span className="register-eye-icon"><Mail size={20} /></span>
          </div>
          <label htmlFor="nin" className="register-label">Your NIN (identification number)</label>
          <div className="register-input-group">
            <input id="nin" type="text" placeholder="07xx" className="register-input" />
            <span className="register-scan-icon"><ScanLine size={20} /></span>
          </div>
          <label htmlFor="fullname" className="register-label">First name & last name</label>
          <div className="register-input-group">
            <input id="fullname" type="text" placeholder="" className="register-input" />
            <span className="register-eye-icon"><Eye size={20} /></span>
          </div>
          <button type="submit" className="register-btn">Register</button>
        </form>
        <div className="register-login-link">Already you have Account? <a href="#">Login</a></div>
        <div className="register-social-icons">
          <span className="register-social-icon"><Mail size={22} /></span>
          <span className="register-social-icon"><img src="/google.svg" alt="Google" style={{width:22, height:22}} /></span>
          <span className="register-social-icon"><Phone size={22} /></span>
        </div>
      </div>
    </div>
  );
} 