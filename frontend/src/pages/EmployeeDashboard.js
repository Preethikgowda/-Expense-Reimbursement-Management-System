import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NewExpenseModal from './NewExpenseModal';
import NotificationBell from '../components/NotificationBell';
import { expenseAPI } from '../services/api';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [isNewExpenseModalOpen, setIsNewExpenseModalOpen] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseAPI.getMyExpenses();
      setExpenses(data.expenses || []);
      setError(null);
    } catch (err) {
      setError('Failed to load expenses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats from expenses
  const calculateStats = () => {
    const total = expenses.length;
    const pending = expenses.filter(e => e.status === 'submitted' || e.status === 'pending').length;
    const approved = expenses.filter(e => e.status === 'approved').length;
    const rejected = expenses.filter(e => e.status === 'rejected').length;
    
    const totalAmount = expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
    const approvedAmount = expenses
      .filter(e => e.status === 'approved')
      .reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);

    return {
      total: { count: total, amount: totalAmount },
      pending: { count: pending },
      approved: { count: approved, amount: approvedAmount },
      rejected: { count: rejected }
    };
  };

  const stats = calculateStats();

  const handleLogout = () => {
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_token');
    navigate('/');
  };

  const userRole = localStorage.getItem('user_role');

  const handleNewExpense = () => {
    setIsNewExpenseModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsNewExpenseModalOpen(false);
  };

  const handleSubmitExpense = async (formData) => {
    try {
      await expenseAPI.submitExpense(formData);
      setIsNewExpenseModalOpen(false);
      await fetchExpenses(); // Refresh list
      alert('Expense submitted successfully!');
    } catch (err) {
      alert('Failed to submit expense: ' + (err.response?.data?.detail || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await expenseAPI.deleteExpense(id);
        // Remove the expense from state immediately
        setExpenses(prevExpenses => prevExpenses.filter(exp => exp.id !== id));
        alert('Expense deleted successfully!');
      } catch (err) {
        alert('Failed to delete expense: ' + (err.response?.data?.detail || err.message));
        console.error('Delete error:', err);
      }
    }
  };

  const filteredExpenses = activeTab === 'All' 
    ? expenses 
    : expenses.filter(exp => {
        const status = exp.status?.toLowerCase() || '';
        if (activeTab === 'Pending') return status === 'submitted' || status === 'pending';
        if (activeTab === 'Approved') return status === 'approved';
        if (activeTab === 'Rejected') return status === 'rejected';
        return true;
      });

  const handleEdit = (id) => {
    navigate(`/edit-expense/${id}`);
  };

  const handleView = (id) => {
    navigate(`/view-expense/${id}`);
  };

  const getStatusBadgeColor = (status) => {
    const statusLower = status?.toLowerCase();
    switch(statusLower) {
      case 'submitted':
      case 'pending':
        return '#FFC107';
      case 'approved':
        return '#28A745';
      case 'rejected':
        return '#DC3545';
      default:
        return '#6C757D';
    }
  };

  return (
    <div className="employee-dashboard">
      <NewExpenseModal 
        isOpen={isNewExpenseModalOpen} 
        onClose={handleCloseModal}
        onSubmit={handleSubmitExpense}
      />
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Employee Dashboard</h1>
          <p>Manage your expense reimbursements</p>
        </div>
        <div className="header-right">
          <button className="btn-new-expense" onClick={handleNewExpense}>
            <span>+</span> New Expense
          </button>
          <NotificationBell />
          {userRole === 'admin' && (
            <button className="btn-admin" onClick={() => navigate('/dashboard/admin')}>Admin</button>
          )}
          <button className="btn-logout" onClick={handleLogout}>
            <span>⬅</span> Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Expenses</span>
            <span className="stat-icon">📋</span>
          </div>
          <div className="stat-value">{stats.total.count}</div>
          <div className="stat-amount">₹{(stats.total.amount || 0).toLocaleString('en-IN')}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Pending</span>
            <span className="stat-icon">⏳</span>
          </div>
          <div className="stat-value" style={{ color: '#FFC107' }}>{stats.pending.count}</div>
          <div className="stat-subtitle">Awaiting approval</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Approved</span>
            <span className="stat-icon">✅</span>
          </div>
          <div className="stat-value" style={{ color: '#28A745' }}>{stats.approved.count}</div>
          <div className="stat-amount">₹{(stats.approved.amount || 0).toLocaleString('en-IN')} total</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Rejected</span>
            <span className="stat-icon">❌</span>
          </div>
          <div className="stat-value" style={{ color: '#DC3545' }}>{stats.rejected.count}</div>
          <div className="stat-subtitle">Needs resubmission</div>
        </div>
      </div>

      {/* My Expenses Section */}
      <div className="expenses-section">
        <div className="expenses-header">
          <div className="expenses-title">
            <h2>My Expenses</h2>
            <p>Track and manage your expense submissions</p>
          </div>
          <div className="expenses-actions">
            <button className="btn-filter">
              <span>🔽</span> Filter
            </button>
            <button className="btn-export">
              <span>⬇</span> Export
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="expense-tabs">
          {['All', 'Pending', 'Approved', 'Rejected'].map(tab => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Expenses List */}
        <div className="expenses-list">
          {loading ? (
            <div className="loading">Loading expenses...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : filteredExpenses.length > 0 ? (
            filteredExpenses.map(expense => (
              <div key={expense.id} className="expense-item">
                <div className="expense-main">
                  <div className="expense-title-section">
                    <h3>{expense.description}</h3>
                    <span className="status-badge" style={{ backgroundColor: getStatusBadgeColor(expense.status) }}>
                      {expense.status?.toUpperCase() || 'PENDING'}
                    </span>
                  </div>
                  <div className="expense-details">
                    <span className="detail-item">
                      <strong>ID:</strong> {expense.expense_number}
                    </span>
                    <span className="detail-item">
                      <strong>Date:</strong> {new Date(expense.expense_date).toLocaleDateString()}
                    </span>
                    <span className="detail-item">
                      <strong>Category:</strong> {expense.category}
                    </span>
                    <span className="detail-item">
                      <strong>Amount:</strong> ₹{parseFloat(expense.amount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  {expense.rejection_reason && (
                    <div className="manager-comment">
                      <strong>Rejection Reason:</strong> {expense.rejection_reason}
                    </div>
                  )}
                </div>
                <div className="expense-actions">
                  <button className="action-btn view-btn" title="View" onClick={() => handleView(expense.id)}>
                    👁
                  </button>
                  {(expense.status?.toLowerCase() === 'submitted' || expense.status?.toLowerCase() === 'pending') && (
                    <>
                      <button className="action-btn edit-btn" title="Edit" onClick={() => handleEdit(expense.id)}>
                        ✏️
                      </button>
                      <button className="action-btn delete-btn" title="Delete" onClick={() => handleDelete(expense.id)}>
                        🗑️
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-expenses">
              <p>No expenses found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
