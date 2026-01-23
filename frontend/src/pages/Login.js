import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { getUserRoleFromToken } from '../utils/jwt';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting login with email:', email);
      // Call backend API (backend expects username, not email)
      const response = await authAPI.login(email, password);
      console.log('Login response:', response);

      // Extract token (response.data already unwrapped by authAPI)
      const token = response?.access_token;
      
      if (token) {
        // Store tokens in localStorage
        localStorage.setItem('user_email', email);
        localStorage.setItem('user_token', token);
        
        // Extract role from JWT token (convert to lowercase for consistency)
        const role = (getUserRoleFromToken(token) || '').toLowerCase();
        localStorage.setItem('user_role', role);
        
        console.log('Login successful! Role:', role);
        
        // Redirect to appropriate dashboard based on role
        let dashboardPath = '/dashboard/employee';
        if (role === 'admin') dashboardPath = '/dashboard/admin';
        else if (role === 'manager') dashboardPath = '/dashboard/manager';
        else if (role === 'finance') dashboardPath = '/dashboard/finance';
        else if (role === 'hr') dashboardPath = '/dashboard/hr';
        
        console.log('Navigating to:', dashboardPath);
        navigate(dashboardPath);
      } else {
        console.log('No access_token in response');
        setError('Login failed - no token received');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.detail || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Sign in</h1>
        <p className="login-subtitle">Enter your credentials to access your account</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="•••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Sign In Button */}
          <button type="submit" className="signin-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Forgot Password Link */}
        <div className="forgot-password-link">
          <span>Forgot your password? </span>
          <a href="/forgot-password">Reset here</a>
        </div>

        {/* Create Account Link */}
        
      </div>
    </div>
  );
};

export default Login;
