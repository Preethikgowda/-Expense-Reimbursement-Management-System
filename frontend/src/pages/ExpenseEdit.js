import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { expenseAPI } from '../services/api';
import './ExpenseEdit.css';

const ExpenseEdit = () => {
  const { expenseId } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    description: '',
    amount: '0.00',
    date: new Date().toISOString().split('T')[0],
    category: 'TRAVEL',
    receipt: null
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const categories = ['TRAVEL', 'FOOD', 'ACCOMMODATION', 'OFFICE', 'CONFERENCE', 'ENTERTAINMENT', 'OTHER'];

  useEffect(() => {
    fetchExpenseDetail();
  }, [expenseId]);

  const fetchExpenseDetail = async () => {
    try {
      setLoading(true);
      const data = await expenseAPI.getExpenseDetail(expenseId);
      setExpense(data);
      
      // Pre-fill the form with existing data
      setFormData({
        description: data.description || '',
        amount: data.amount?.toString() || '0.00',
        date: new Date(data.expense_date).toISOString().split('T')[0],
        category: data.category || 'TRAVEL',
        receipt: null // File input cannot be pre-filled
      });
      setError(null);
    } catch (err) {
      setError('Failed to load expense details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024;

      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          receipt: 'Only PNG, JPG, and PDF files are allowed'
        }));
        return;
      }

      if (file.size > maxSize) {
        setErrors(prev => ({
          ...prev,
          receipt: 'File size must not exceed 5MB'
        }));
        return;
      }

      setFormData(prev => ({
        ...prev,
        receipt: file
      }));
      setErrors(prev => ({
        ...prev,
        receipt: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      await expenseAPI.updateExpense(expenseId, formData);
      alert('Expense updated successfully!');
      navigate(`/view-expense/${expenseId}`);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || err.message || 'Failed to update expense';
      alert('Error: ' + errorMsg);
      console.error('Update error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/view-expense/${expenseId}`);
  };

  if (loading) {
    return (
      <div className="edit-container">
        <div className="loading">Loading expense...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="edit-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/dashboard/employee')} className="btn-back">
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  if (!expense) {
    return (
      <div className="edit-container">
        <div className="error-message">Expense not found</div>
        <button onClick={() => navigate('/dashboard/employee')} className="btn-back">
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  // Check if expense can be edited
  if (expense.status?.toLowerCase() !== 'submitted') {
    return (
      <div className="edit-container">
        <div className="error-message">
          ❌ Cannot edit this expense. Only expenses with status "Submitted" can be edited.
          <br />
          Current Status: <strong>{expense.status?.toUpperCase()}</strong>
        </div>
        <button onClick={() => navigate(`/view-expense/${expenseId}`)} className="btn-back">
          ← Back to Expense Details
        </button>
      </div>
    );
  }

  return (
    <div className="edit-container">
      <div className="edit-card">
        <div className="edit-header">
          <h1>✏️ Edit Expense</h1>
          <p>Update your expense details below</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Amount (₹) *</label>
              <input
                type="number"
                id="amount"
                name="amount"
                step="0.01"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="0.00"
                className={errors.amount ? 'error' : ''}
              />
              {errors.amount && <span className="error-text">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="date">Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className={errors.date ? 'error' : ''}
              />
              {errors.date && <span className="error-text">{errors.date}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={errors.category ? 'error' : ''}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="error-text">{errors.category}</span>}
            </div>
          </div>

          <div className="form-group full">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the expense purpose..."
              rows="5"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>

          <div className="form-group full">
            <label htmlFor="receipt">Upload New Receipt (Optional)</label>
            <p className="receipt-hint">PNG, JPG, PDF (max 5MB)</p>
            <input
              type="file"
              id="receipt"
              name="receipt"
              accept="image/png,image/jpeg,application/pdf"
              onChange={handleFileChange}
              className={errors.receipt ? 'error' : ''}
            />
            {errors.receipt && <span className="error-text">{errors.receipt}</span>}
            {formData.receipt && (
              <p className="file-selected">✓ New file selected: {formData.receipt.name}</p>
            )}
            {expense.bill_file_name && !formData.receipt && (
              <p className="current-file">📄 Current file: {expense.bill_file_name}</p>
            )}
          </div>

          <div className="action-buttons">
            <button type="button" onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseEdit;
