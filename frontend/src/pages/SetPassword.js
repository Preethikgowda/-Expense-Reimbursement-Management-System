import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './SetPassword.css';

const SetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const [form, setForm] = useState({
    password: '',
    confirm_password: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setMessage({
        type: 'error',
        text: 'Invalid invitation link. No token provided.'
      });
    }
  }, [token]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(password)) {
      return 'Password must contain at least one number';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    // Validate password
    const passwordError = validatePassword(form.password);
    if (passwordError) {
      setMessage({ type: 'error', text: passwordError });
      return;
    }

    // Check passwords match
    if (form.password !== form.confirm_password) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/auth/set-password', {
        token: token,
        password: form.password,
        confirm_password: form.confirm_password
      });

      const data = response.data;
      
      setSuccess(true);
      setMessage({
        type: 'success',
        text: `🎉 ${data.message || 'Password set successfully!'} Welcome aboard, ${data.user?.full_name || 'User'}!`
      });

    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.detail || 'Failed to set password. Please try again or contact your administrator.'
      });
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => {
    navigate('/login');
  };

  if (!token) {
    return (
      <div className="set-password-container">
        <div className="set-password-card error-card">
          <h1>❌ Invalid Link</h1>
          <p>This invitation link is invalid or has expired.</p>
          <p>Please contact your administrator to request a new invitation.</p>
          <button onClick={goToLogin} className="login-btn">Go to Login</button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="set-password-container">
        <div className="set-password-card success-card">
          <div className="success-icon">🎉</div>
          <h1>Account Activated!</h1>
          <p className="success-message">{message.text}</p>
          <p>Your account is now active. You can login with your username and the password you just set.</p>
          <button onClick={goToLogin} className="login-btn">
            ✨ Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="set-password-container">
      <div className="set-password-card">
        <div className="welcome-header">
          <h1>🎉 Welcome to UST!</h1>
          <p>Set your password to activate your account</p>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="set-password-form">
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your new password"
              required
              minLength={8}
            />
            <small className="hint">
              Must be at least 8 characters with uppercase, lowercase, and numbers
            </small>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Setting Password...' : '🔐 Set Password & Activate Account'}
          </button>
        </form>

        <div className="help-text">
          <p>Already have an account? <span onClick={goToLogin} className="link">Login here</span></p>
        </div>
      </div>
    </div>
  );
};

export default SetPassword;
