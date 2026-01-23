import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-outer">
      
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">ExpenSync</div>
        <ul className="navbar-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#trust">Trust</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><button className="nav-link-btn" onClick={() => navigate('/login')}>Login</button></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="blue-text">Next-Gen</span> Expense Management
            <br />
            <span className="pink-text">for Fast-Moving Teams</span>
          </h1>

          <p className="hero-subtitle">
            Capture, track, and approve expenses in real time.<br />
            Enjoy playful design, smart AI, and a delightful experience.
          </p>

          <div className="hero-buttons">
            
            <button 
  className="btn-secondary" 
  onClick={() => navigate('/login')}
>
  Start Now
</button>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <h2>Why Choose ExpenSync?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <div className="icon blue">📄</div>
            <h3>Easy Submission</h3>
            <p>Submit expenses quickly with receipt upload and automatic categorization</p>
          </div>

          <div className="feature-card">
            <div className="icon purple">🤖</div>
            <h3>AI Verification</h3>
            <p>Gemini AI analyzes receipts for authenticity and fraud detection</p>
          </div>

          <div className="feature-card">
            <div className="icon green">🛡️</div>
            <h3>Secure Approval</h3>
            <p>Managers review with AI insights for quick, informed decisions</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
