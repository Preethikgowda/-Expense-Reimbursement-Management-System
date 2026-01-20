import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { adminAPI } from '../../api';
import './Admin.css';

const AdminUserDetail = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, [userId]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getUser(userId);
      setUser(res.data || res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async () => {
    try {
      await adminAPI.toggleActive(userId);
      await fetchUser();
    } catch (err) {
      alert('Failed to toggle active');
    }
  };

  const handleToggleClaim = async () => {
    try {
      await adminAPI.toggleClaimPermission(userId);
      await fetchUser();
    } catch (err) {
      alert('Failed to toggle claim permission');
    }
  };

  const handleResend = async () => {
    try {
      await adminAPI.resendInvitation(userId);
      alert('Invitation resent');
    } catch (err) {
      alert('Failed to resend invitation');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await adminAPI.deleteUser(userId);
      alert('User deleted');
      navigate('/admin/users');
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  const handleUpdateRole = async () => {
    const role = prompt('Enter new role (admin/manager/employee):', user?.role || 'employee');
    if (!role) return;
    try {
      await adminAPI.updateRole(userId, role);
      await fetchUser();
    } catch (err) {
      alert('Failed to update role');
    }
  };

  const handleUpdateGrade = async () => {
    const grade = prompt('Enter new grade (e.g., G1):', user?.grade || 'G1');
    if (!grade) return;
    try {
      await adminAPI.updateGrade(userId, grade);
      await fetchUser();
    } catch (err) {
      alert('Failed to update grade');
    }
  };

  return (
    <div className="admin-user-detail">
      <button onClick={() => navigate('/admin/users')}>Back to Users</button>
      {loading ? (
        <p>Loading...</p>
      ) : !user ? (
        <p>User not found</p>
      ) : (
        <div className="user-card">
          <h2>{user.name || user.full_name || 'Unnamed'}</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Employee ID:</strong> {user.employee_id || '-'}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Grade:</strong> {user.grade || '-'}</p>
          <p><strong>Active:</strong> {user.is_active ? 'Yes' : 'No'}</p>

          <div className="user-actions">
            <button onClick={handleToggleActive}>Toggle Active</button>
            <button onClick={handleToggleClaim}>Toggle Claim Permission</button>
            <button onClick={handleResend}>Resend Invitation</button>
            <button onClick={handleUpdateRole}>Update Role</button>
            <button onClick={handleUpdateGrade}>Update Grade</button>
            <button onClick={handleDelete}>Delete User</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUserDetail;
