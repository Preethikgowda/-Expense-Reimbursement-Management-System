import React, { useEffect, useState } from 'react';
import { adminAPI } from '../../api';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminUsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getAllUsers();
      const data = res.data || res;
      // Backend returns an array of users. Show all users, including admins
      const list = Array.isArray(data) ? data : (data.users || data.users_list || []);
      setUsers(list);
    } catch (err) {
      console.error(err);
      setUsers([]);
      alert('Failed to load users. Please check your backend connection or API response.');
    } finally {
      setLoading(false);
    }
  };

  const handleView = (id) => navigate(`/admin/users/${id}`);

  return (
    <div className="admin-users">
      <div className="users-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/dashboard/admin')}>← Back to Dashboard</button>
          <h2>All Users</h2>
        </div>
        <div className="header-right">
          <button onClick={() => navigate('/admin/create-user')}>Create User</button>
        </div>
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.employee_id || '-'}</td>
                <td>{u.name || u.full_name || '-'}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.is_active ? 'Yes' : 'No'}</td>
                <td>
                  <button onClick={() => handleView(u.id)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminUsersList;
