import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminCreateUser = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    full_name: '',
    role: 'employee',
    grade: 'A',
    department: '',
    phone: '',
    can_claim_expenses: true,
    send_invitation: true
  });
  const [loading, setLoading] = useState(false);
  const [nextEmployeeId, setNextEmployeeId] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchNextEmployeeId();
  }, []);

  const fetchNextEmployeeId = async () => {
    try {
      const res = await adminAPI.getNextEmployeeId();
      setNextEmployeeId(res.data?.next_employee_id || res.data?.employee_id || '');
    } catch (err) {
      console.error('Failed to get next employee id');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    try {
      const res = await adminAPI.createUser(form);
      const data = res.data || res;
      
      setMessage({
        type: 'success',
        text: `✅ User created successfully! Employee ID: ${data.user?.employee_id || 'N/A'}. ${data.invitation?.sent ? 'Invitation email sent!' : 'Invitation not sent.'} Redirecting to dashboard...`
      });
      
      // Redirect to admin dashboard after 1.5 seconds
      setTimeout(() => {
        navigate('/dashboard/admin');
      }, 1500);
      
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'Failed to create user: ' + (err.response?.data?.detail || err.message)
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-create-user">
      <div className="page-header">
        <div className="header-buttons">
          <button className="back-btn" onClick={() => navigate('/dashboard/admin')}>← Back to Dashboard</button>
          <button className="back-btn" onClick={() => navigate('/admin/users')}>← Back to Users</button>
        </div>
        <h2>Create New User</h2>
        {nextEmployeeId && (
          <p className="next-id-preview">Next Employee ID: <strong>{nextEmployeeId}</strong> (auto-assigned)</p>
        )}
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="create-user-form">
        <div className="form-row">
          <label>
            Username *
            <input 
              name="username" 
              value={form.username} 
              onChange={handleChange} 
              required 
              minLength={3}
              placeholder="e.g., john.doe"
            />
          </label>
          <label>
            Email *
            <input 
              name="email" 
              type="email" 
              value={form.email} 
              onChange={handleChange} 
              required 
              placeholder="e.g., john.doe@company.com"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Full Name *
            <input 
              name="full_name" 
              value={form.full_name} 
              onChange={handleChange} 
              required 
              minLength={2}
              placeholder="e.g., John Doe"
            />
          </label>
          <label>
            Phone
            <input 
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              placeholder="e.g., +91 9876543210"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Role *
            <select name="role" value={form.role} onChange={handleChange} required>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="finance">Finance</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <label>
            Grade *
            <select name="grade" value={form.grade} onChange={handleChange} required>
              <option value="A">Grade A</option>
              <option value="B">Grade B</option>
              <option value="C">Grade C</option>
              <option value="D">Grade D</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Department *
            <input 
              name="department" 
              value={form.department} 
              onChange={handleChange} 
              required
              placeholder="e.g., Engineering, Sales, HR"
            />
          </label>
        </div>

        <div className="form-row checkboxes">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              name="can_claim_expenses" 
              checked={form.can_claim_expenses} 
              onChange={handleChange} 
            />
            Can Claim Expenses
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              name="send_invitation" 
              checked={form.send_invitation} 
              onChange={handleChange} 
            />
            Send Invitation Email
          </label>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={() => navigate('/admin/users')}>
            Cancel
          </button>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Creating User...' : '✨ Create User'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminCreateUser;
