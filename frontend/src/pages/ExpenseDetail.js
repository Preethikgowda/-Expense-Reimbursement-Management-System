import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { expenseAPI } from '../services/api';
import './ExpenseDetail.css';

const ExpenseDetail = () => {
  const { expenseId } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userRole = localStorage.getItem('user_role'); // Get user role

  useEffect(() => {
    fetchExpenseDetail();
  }, [expenseId]);

  const fetchExpenseDetail = async () => {
    try {
      setLoading(true);
      const data = await expenseAPI.getExpenseDetail(expenseId);
      setExpense(data);
      setError(null);
    } catch (err) {
      setError('Failed to load expense details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadBill = async () => {
    if (expense?.bill_file_name) {
      try {
        // Download the file from the server
        const response = await fetch(
          `http://localhost:8000/api/expenses/${expenseId}/bill`,
          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('user_token')}`
            }
          }
        );
        
        if (!response.ok) {
          throw new Error('Failed to download bill');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = expense.bill_file_name;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (err) {
        alert('Failed to download bill');
        console.error(err);
      }
    }
  };

  const handleEdit = () => {
    navigate(`/edit-expense/${expenseId}`);
  };

  const handleBack = () => {
    navigate('/dashboard/employee');
  };

  if (loading) {
    return (
      <div className="expense-detail-container">
        <div className="loading">Loading expense details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="expense-detail-container">
        <div className="error">{error}</div>
        <button onClick={handleBack} className="btn-back">← Back</button>
      </div>
    );
  }

  if (!expense) {
    return (
      <div className="expense-detail-container">
        <div className="error">Expense not found</div>
        <button onClick={handleBack} className="btn-back">← Back</button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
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
    <div className="expense-detail-container">
      <div className="detail-card">
        {/* Header */}
        <div className="detail-header">
          <div>
            <h1>{expense.description}</h1>
            <p className="expense-number">ID: {expense.expense_number}</p>
          </div>
          <span 
            className="status-badge" 
            style={{ backgroundColor: getStatusColor(expense.status) }}
          >
            {expense.status?.toUpperCase() || 'PENDING'}
          </span>
        </div>

        {/* Main Details */}
        <div className="detail-section">
          <h2>Expense Details</h2>
          
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Amount</span>
              <span className="detail-value">₹{parseFloat(expense.amount).toLocaleString('en-IN')}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Date</span>
              <span className="detail-value">{new Date(expense.expense_date).toLocaleDateString()}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Category</span>
              <span className="detail-value">{expense.category}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Status</span>
              <span className="detail-value" style={{ color: getStatusColor(expense.status) }}>
                {expense.status?.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="detail-full">
            <span className="detail-label">Description</span>
            <p className="detail-value">{expense.description}</p>
          </div>
        </div>

        {/* Bill Section */}
        {expense.bill_file_name && (
          <div className="detail-section">
            <h2>Receipt/Bill</h2>
            <div className="bill-section">
              <div className="bill-info">
                <span className="bill-icon">📄</span>
                <div>
                  <p className="bill-name">{expense.bill_file_name}</p>
                  {expense.bill_number && (
                    <p className="bill-number">Bill #: {expense.bill_number}</p>
                  )}
                  {expense.vendor_name && (
                    <p className="bill-vendor">Vendor: {expense.vendor_name}</p>
                  )}
                </div>
              </div>
              <button 
                className="btn-download" 
                onClick={handleDownloadBill}
              >
                ⬇ Download Bill
              </button>
            </div>
          </div>
        )}

        {/* AI Analysis Section - Only for Managers */}
        {expense.ai_analysis && userRole === 'manager' && (
          <div className="detail-section">
            <h2>AI Analysis</h2>
            <div className="ai-details">
              <div className="ai-item">
                <span className="ai-label">Authenticity</span>
                <span className="ai-value">
                  {expense.ai_analysis.is_authentic ? '✅ Authentic' : '❌ Not Authentic'}
                </span>
              </div>
              
              <div className="ai-item">
                <span className="ai-label">Confidence Score</span>
                <span className="ai-value">{expense.ai_analysis.confidence_score}%</span>
              </div>
              
              {expense.ai_analysis.summary && (
                <div className="ai-item full">
                  <span className="ai-label">AI Summary</span>
                  <p className="ai-value">{expense.ai_analysis.summary}</p>
                </div>
              )}

              {expense.ai_analysis.red_flags && expense.ai_analysis.red_flags.length > 0 && (
                <div className="ai-item full">
                  <span className="ai-label">Issues Detected</span>
                  <ul className="red-flags">
                    {expense.ai_analysis.red_flags.map((flag, idx) => (
                      <li key={idx}>⚠️ {flag}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rejection Reason */}
        {expense.rejection_reason && (
          <div className="detail-section rejection-section">
            <h2>Rejection Reason</h2>
            <p className="rejection-reason">{expense.rejection_reason}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="action-buttons">
          <button onClick={handleBack} className="btn-secondary">← Back to Dashboard</button>
          {expense.status?.toLowerCase() === 'submitted' && (
            <button onClick={handleEdit} className="btn-primary">✏️ Edit Expense</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseDetail;
