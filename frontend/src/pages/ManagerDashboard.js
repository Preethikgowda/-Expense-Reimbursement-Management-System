import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { approvalAPI } from '../services/api';
import NotificationBell from '../components/NotificationBell';
import axios from 'axios';
import './ManagerDashboard.css';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [pendingExpenses, setPendingExpenses] = useState([]);
  const [approvedExpenses, setApprovedExpenses] = useState([]);
  const [rejectedExpenses, setRejectedExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllExpenses();
  }, []);

  const fetchAllExpenses = async () => {
    try {
      setLoading(true);
      console.log('Fetching all expenses...');
      
      // Fetch pending, approved, and rejected in parallel
      const [pendingData, approvedData, rejectedData] = await Promise.all([
        approvalAPI.getPendingApprovals(),
        approvalAPI.getApprovedExpenses(),
        approvalAPI.getRejectedExpenses()
      ]);
      
      console.log('Pending:', pendingData);
      console.log('Approved:', approvedData);
      console.log('Rejected:', rejectedData);
      
      setPendingExpenses(pendingData.expenses || []);
      setApprovedExpenses(approvedData.expenses || []);
      setRejectedExpenses(rejectedData.expenses || []);
      setError(null);
    } catch (err) {
      setError('Failed to load expenses');
      console.error('Fetch error:', err);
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

  const handleExportReports = () => {
    alert('Exporting reports...');
  };

  const handleApprove = async (id) => {
    try {
      console.log('Approving expense ID:', id);
      const result = await approvalAPI.approveExpense(id);
      console.log('Approval result:', result);
      
      // Refresh all expenses from backend
      await fetchAllExpenses();
      
      alert('Expense approved successfully! Employee will be notified.');
    } catch (err) {
      console.error('Approval error:', err);
      alert('Failed to approve expense: ' + (err.response?.data?.detail || err.message));
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt('Please enter rejection reason:');
    if (reason) {
      try {
        await approvalAPI.rejectExpense(id, reason);
        
        // Refresh all expenses from backend
        await fetchAllExpenses();
        
        alert('Expense rejected successfully! Employee will be notified.');
      } catch (err) {
        alert('Failed to reject expense: ' + (err.response?.data?.detail || err.message));
      }
    }
  };

  const handleView = (id) => {
    navigate(`/expense-detail/${id}`);
  };

  const getCurrentTabExpenses = () => {
    if (activeTab === 'pending') return pendingExpenses;
    if (activeTab === 'approved') return approvedExpenses;
    if (activeTab === 'rejected') return rejectedExpenses;
    return [];
  };

  const filteredExpenses = getCurrentTabExpenses().filter(expense => {
    const matchesSearch = 
      expense.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.vendor_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.expense_number?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'All Categories' || 
      expense.category?.toUpperCase() === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const categories = ['All Categories', 'TRAVEL', 'FOOD', 'OFFICE', 'CONFERENCE', 'ACCOMMODATION'];

  const getAIStatusColor = (confidence) => {
    if (confidence >= 90) return '#28A745';
    if (confidence >= 75) return '#FFC107';
    return '#DC3545';
  };

  const stats = {
    pendingReview: { count: pendingExpenses.length, subtitle: 'Awaiting your action' },
    approvedToday: { count: approvedExpenses.length, subtitle: 'Processed' },
    rejectedToday: { count: rejectedExpenses.length, subtitle: 'Declined claims' },
    aiFlagged: { count: pendingExpenses.filter(e => e.ai_confidence_score < 75).length, subtitle: 'Needs attention' },
    totalAmount: { amount: (pendingExpenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0) / 1000).toFixed(0) + 'K', subtitle: 'Pending review' }
  };

  return (
    <div className="manager-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Manager Dashboard</h1>
          <p>Review and approve expense reimbursements</p>
        </div>
        <div className="header-right">
          <button className="btn-export-reports" onClick={handleExportReports}>
            <span>⬇</span> Export Reports
          </button>
          <NotificationBell />
          <button className="btn-logout" onClick={handleLogout}>
            <span>⬅</span> Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Pending Review</span>
            <span className="stat-icon">⏳</span>
          </div>
          <div className="stat-value" style={{ color: '#FFC107' }}>
            {stats.pendingReview.count}
          </div>
          <div className="stat-subtitle">{stats.pendingReview.subtitle}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Approved</span>
            <span className="stat-icon">✅</span>
          </div>
          <div className="stat-value" style={{ color: '#28A745' }}>
            {stats.approvedToday.count}
          </div>
          <div className="stat-subtitle">{stats.approvedToday.subtitle}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Rejected</span>
            <span className="stat-icon">❌</span>
          </div>
          <div className="stat-value" style={{ color: '#DC3545' }}>
            {stats.rejectedToday.count}
          </div>
          <div className="stat-subtitle">{stats.rejectedToday.subtitle}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">AI Flagged</span>
            <span className="stat-icon">⚠️</span>
          </div>
          <div className="stat-value" style={{ color: '#DC3545' }}>
            {stats.aiFlagged.count}
          </div>
          <div className="stat-subtitle">{stats.aiFlagged.subtitle}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Amount</span>
            <span className="stat-icon">📈</span>
          </div>
          <div className="stat-value">₹{stats.totalAmount.amount}</div>
          <div className="stat-subtitle">{stats.totalAmount.subtitle}</div>
        </div>
      </div>

      {/* Expenses Section */}
      <div className="pending-expenses-section">
        <div className="section-header">
          <div className="section-title">
            <h2>Expense Claims</h2>
            <p>Review and approve employee expense claims</p>
          </div>

          {/* Tabs */}
          <div className="tabs-container">
            <button
              className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
              onClick={() => setActiveTab('pending')}
            >
              Pending ({pendingExpenses.length})
            </button>
            <button
              className={`tab ${activeTab === 'approved' ? 'active' : ''}`}
              onClick={() => setActiveTab('approved')}
            >
              Approved ({approvedExpenses.length})
            </button>
            <button
              className={`tab ${activeTab === 'rejected' ? 'active' : ''}`}
              onClick={() => setActiveTab('rejected')}
            >
              Rejected ({rejectedExpenses.length})
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="search-filter-container">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by employee, ID, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <select
            className="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Expenses List */}
        <div className="expenses-list">
          {loading ? (
            <div className="loading">Loading expenses...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : filteredExpenses.length > 0 ? (
            filteredExpenses.map(expense => {
              const aiConfidence = expense.ai_confidence_score || expense.ai_analysis?.confidence_score || 0;
              const aiVerdict = expense.ai_summary || expense.ai_analysis?.summary || 'No AI analysis available';
              
              return (
                <div key={expense.id} className="expense-card">
                  <div className="expense-header">
                    <div className="expense-title-section">
                      <h3>{expense.description}</h3>
                      {aiConfidence > 0 && (
                        <span className="ai-badge" style={{ backgroundColor: getAIStatusColor(aiConfidence) }}>
                          AI: {aiConfidence >= 75 ? 'Authentic' : 'Review'} ({aiConfidence}%)
                        </span>
                      )}
                      {activeTab !== 'pending' && (
                        <span className={`status-badge ${expense.approval_status}`}>
                          {expense.approval_status === 'approved' ? '✓ Approved' : '✗ Rejected'}
                        </span>
                      )}
                    </div>
                    <button className="view-btn" onClick={() => handleView(expense.id)} title="View">
                      👁
                    </button>
                  </div>

                  <div className="expense-meta">
                    <span className="meta-item">
                      <span className="meta-icon">👤</span>
                      Employee #{expense.employee_id}
                    </span>
                    <span className="meta-item">
                      <span className="meta-icon">📅</span>
                      {new Date(expense.expense_date).toLocaleDateString()}
                    </span>
                    <span className="meta-item">
                      <span className="meta-icon">🏷️</span>
                      {expense.category}
                    </span>
                    <span className="meta-item">
                      <span className="meta-icon">💰</span>
                      ₹{parseFloat(expense.amount).toLocaleString('en-IN')}
                    </span>
                    <span className="meta-item meta-id">
                      ID: {expense.expense_number}
                    </span>
                  </div>

                  {/* AI Analysis Section */}
                  <div className="ai-analysis-section">
                    <h4>AI Analysis</h4>
                    <div><strong>Summary:</strong> {expense.ai_summary || expense.ai_analysis?.summary || 'N/A'}</div>
                    <div><strong>Recommendation:</strong> {expense.ai_recommendation || expense.ai_analysis?.recommendation || 'N/A'}</div>
                    <div><strong>Confidence Score:</strong> {expense.ai_confidence_score !== undefined ? expense.ai_confidence_score : (expense.ai_analysis?.confidence_score || 'N/A')}</div>
                    <div style={{ marginTop: '0.5em' }}>
                      <strong>Full Analysis:</strong>
                      <pre style={{ background: '#f8f8f8', padding: '0.5em', borderRadius: '4px', maxHeight: '200px', overflow: 'auto' }}>
                        {expense.ai_analysis ? JSON.stringify(expense.ai_analysis, null, 2) : 'N/A'}
                      </pre>
                    </div>
                  </div>

                  {activeTab === 'pending' && (
                    <div className="action-buttons">
                      <button 
                        className="btn-approve"
                        onClick={() => handleApprove(expense.id)}
                      >
                        ✓ Approve
                      </button>
                      <button 
                        className="btn-reject"
                        onClick={() => handleReject(expense.id)}
                      >
                        ✗ Reject
                      </button>
                    </div>
                  )}

                  {activeTab === 'rejected' && expense.rejection_reason && (
                    <div className="rejection-reason">
                      <span className="rejection-label">Rejection Reason:</span>
                      <span className="rejection-text">{expense.rejection_reason}</span>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="no-expenses">
              <p>No {activeTab} expenses to review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
