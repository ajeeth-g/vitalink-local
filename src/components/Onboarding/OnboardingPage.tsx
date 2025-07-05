import './OnboardingPage.css';

interface OnboardingPageProps {
  onNext: () => void;
}

export default function OnboardingPage({ onNext }: OnboardingPageProps) {
  return (
    <div className="onboarding-root custom-onboarding-root">
      {/* Left Side: Terms and Welcome */}
      <div className="onboarding-left-panel">
        <div className="onboarding-terms-title">Terms and Conditions</div>
        <div className="onboarding-welcome-card">
          <div className="onboarding-welcome-title">Welcome to VitalLink!</div>
          <div className="onboarding-welcome-desc">
            Your personal health management assistant.<br/>
            Quickly access your medical records and recommendations.<br/><br/>
            Press "Next" to learn more!
          </div>
          <div className="onboarding-progress-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <button className="onboarding-next-btn" onClick={onNext}>Next</button>
        </div>
      </div>
      {/* Right Side: Logo, Illustration, Role Selection */}
      <div className="onboarding-right-panel">
        <img src="/Logo.svg" alt="Vitalink Logo" className="onboarding-vitalink-logo" />
        <img src="/HeroPic.svg" alt="Illustration" className="onboarding-illustration-img" />
        <div className="onboarding-who-title">Who are you?</div>
        <div className="onboarding-role-btns">
          <button className="onboarding-role-btn patient">I am patient</button>
          <button className="onboarding-role-btn specialist">I am a specialist</button>
        </div>
      </div>
    </div>
  );
} 