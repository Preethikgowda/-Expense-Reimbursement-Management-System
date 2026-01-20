
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/login');
  };

  return (
    <div className="landing-outer">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-logo">ExpenSync</div>
        <ul className="navbar-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#trust">Trust</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#login" onClick={e => {e.preventDefault(); handleGetStarted();}}>Login</a></li>
          <li><a href="#demo" className="navbar-demo">Request Demo</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero-section advanced-hero-bg">
        <div className="hero-content">
          <h1 className="hero-title advanced-hero-title">
            <span className="gradient-text">Next-Gen</span> Expense Management<br/>
            <span className="hero-highlight">for Fast-Moving Teams</span>
          </h1>
          <p className="hero-subtitle advanced-hero-subtitle">
            Capture, track, and approve expenses in real time.<br/>
            Enjoy playful design, smart AI, and a delightful experience.
          </p>
          <div className="hero-cta">
            <button className="primary-cta animated-cta" onClick={handleGetStarted}>
              <span>🚀</span> Start Now
            </button>
            <button className="secondary-cta glass-btn">Try Demo</button>
          </div>
        </div>
        {/* No dashboard mockup here, keep hero section clean */}
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <h2 className="section-title">Why Choose ExpenSync?</h2>
        <div className="features-grid">
          {/* Easy Submission Card */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="6" y="8" width="20" height="24" rx="2" stroke="#007bff" strokeWidth="2" fill="none"/>
                <path d="M12 14L20 14M12 19L28 19M12 24L28 24" stroke="#007bff" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="28" cy="12" r="6" fill="#007bff"/>
                <path d="M26 13L27.5 14.5L30 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Easy Submission</h3>
            <p>Submit expenses quickly with receipt upload and automatic categorization</p>
          </div>

          {/* AI Verification Card */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="14" stroke="#a855f7" strokeWidth="2" fill="none"/>
                <path d="M20 10L24 18H16L20 10Z" fill="#a855f7"/>
                <circle cx="20" cy="26" r="2" fill="#a855f7"/>
              </svg>
            </div>
            <h3>AI Verification</h3>
            <p>Gemini AI analyzes receipts for authenticity and fraud detection</p>
          </div>

          {/* Secure Approval Card */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 6L28 10V18C28 25 20 32 20 32C20 32 12 25 12 18V10L20 6Z" stroke="#28a745" strokeWidth="2" fill="none"/>
                <path d="M16 20L19 23L24 17" stroke="#28a745" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Secure Approval</h3>
            <p>Managers review with AI insights for quick, informed decisions</p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section" id="trust">
        <h2 className="section-title">Trusted by Leading Enterprises</h2>
        <div className="trust-logos">
          <div className="trust-logo">Acme Corp</div>
          <div className="trust-logo">Globex</div>
          <div className="trust-logo">Initech</div>
          <div className="trust-logo">Umbrella</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2 className="cta-title">Ready to transform your expense process?</h2>
        <p className="cta-subtitle">Join hundreds of companies using ExpenSync to save time and money.</p>
        <button className="primary-cta cta-btn" onClick={handleGetStarted}>Start Free Trial</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <span>© {new Date().getFullYear()} ExpenSync. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
