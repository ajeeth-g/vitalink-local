import './LoginPage.css';

export default function LoginPage() {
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
      {/* Right Side: Logo, Illustration, Role Selection */}
      <div className="login-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="login-vitalink-logo" />
        <img src="/HeroPic.svg" alt="Illustration" className="login-illustration-img" />
        <div className="login-who-title">Who are you?</div>
        <div className="login-role-btns">
          <button className="login-role-btn patient">I am patient</button>
          <button className="login-role-btn specialist">I am a specialist</button>
        </div>
      </div>
    </div>
  );
} 