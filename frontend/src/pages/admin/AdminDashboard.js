import React, { useEffect, useState } from 'react';
import { adminAPI } from '../../api';
import { useNavigate } from 'react-router-dom';
import NotificationBell from '../../components/NotificationBell';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('user_token');
    const role = localStorage.getItem('user_role');
    
    console.log('AdminDashboard loaded - Token:', !!token, 'Role:', role);
    
    if (!token || !role) {
      console.log('Not authenticated, redirecting...');
      navigate('/login');
      return;
    }
    
    if (role !== 'admin') {
      console.log('Not admin (role is ' + role + '), redirecting...');
      navigate('/login');
      return;
    }
    
    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminAPI.getSystemStats();
      setStats(res.data || res);
    } catch (err) {
      console.error('Failed to load system stats', err);
      setError('Failed to load statistics. The server might be unavailable.');
      // Don't redirect - just show the error
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_token');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <h1>🛡️ Admin Dashboard</h1>
          
        </div>
        <div className="header-right">
          <button onClick={() => navigate('/admin/users')}>👥 Manage Users</button>
          <button onClick={() => navigate('/admin/create-user')} style={{marginLeft: '10px'}}>➕ Create User</button>
          <button onClick={handleLogout} style={{marginLeft: '10px', background: '#ef4444'}}>⬅ Logout</button>
        </div>
      </div>

      <div className="admin-content">
        {loading ? (
          <p>Loading stats...</p>
        ) : error ? (
          <div className="error-message" style={{background: '#fee2e2', color: '#dc2626', padding: '16px', borderRadius: '8px', marginBottom: '20px'}}>
            {error}
            <button onClick={fetchStats} style={{marginLeft: '10px', padding: '6px 12px'}}>Retry</button>
          </div>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>👥 Total Users</h3>
              <p>{stats?.users?.total ?? 'N/A'}</p>
            </div>
            <div className="stat-card">
              <h3>📝 Total Expenses</h3>
              <p>{stats?.expenses?.total ?? 'N/A'}</p>
            </div>
            <div className="stat-card">
              <h3>⏳ Pending Approvals</h3>
              <p>{stats?.expenses?.pending ?? 'N/A'}</p>
            </div>
            <div className="stat-card">
              <h3>✅ Approved</h3>
              <p>{stats?.expenses?.approved ?? 'N/A'}</p>
            </div>
          </div>
        )}

        <div className="quick-actions" style={{marginTop: '32px'}}>
          <h2>Quick Actions</h2>
          <div className="stats-grid" style={{marginTop: '16px'}}>
            <div className="stat-card" style={{cursor: 'pointer'}} onClick={() => navigate('/admin/create-user')}>
              <h3>➕ Create New User</h3>
              <p style={{fontSize: '14px', color: '#666'}}>Add employee, manager, or admin</p>
            </div>
            <div className="stat-card" style={{cursor: 'pointer'}} onClick={() => navigate('/admin/users')}>
              <h3>👥 View All Users</h3>
              <p style={{fontSize: '14px', color: '#666'}}>Manage existing users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
