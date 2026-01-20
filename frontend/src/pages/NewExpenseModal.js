import React, { useState } from 'react';
import './NewExpenseModal.css';

const NewExpenseModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    amount: '0.00',
    date: new Date().toISOString().split('T')[0],
    category: 'TRAVEL',
    description: '',
    receipts: []
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const categories = ['TRAVEL', 'FOOD', 'ACCOMMODATION', 'OFFICE', 'CONFERENCE', 'ENTERTAINMENT', 'OTHER'];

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
    const files = Array.from(e.target.files);
    const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    let fileErrors = [];
    const validFiles = files.filter(file => {
      if (!validTypes.includes(file.type)) {
        fileErrors.push(`${file.name}: Invalid file type`);
        return false;
      }
      if (file.size > maxSize) {
        fileErrors.push(`${file.name}: File size exceeds 5MB`);
        return false;
      }
      return true;
    });
    setFormData(prev => ({
      ...prev,
      receipts: [...prev.receipts, ...validFiles]
    }));
    setErrors(prev => ({
      ...prev,
      receipts: fileErrors.length > 0 ? fileErrors.join(', ') : ''
    }));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('drag-over');
    const files = Array.from(e.dataTransfer.files);
    const validTypes = ['image/png', 'image/jpeg', 'application/pdf'];
    const maxSize = 5 * 1024 * 1024;
    let fileErrors = [];
    const validFiles = files.filter(file => {
      if (!validTypes.includes(file.type)) {
        fileErrors.push(`${file.name}: Invalid file type`);
        return false;
      }
      if (file.size > maxSize) {
        fileErrors.push(`${file.name}: File size exceeds 5MB`);
        return false;
      }
      return true;
    });
    setFormData(prev => ({
      ...prev,
      receipts: [...prev.receipts, ...validFiles]
    }));
    setErrors(prev => ({
      ...prev,
      receipts: fileErrors.length > 0 ? fileErrors.join(', ') : ''
    }));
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

    // Receipts are optional

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Call the onSubmit callback which handles the actual API call
      await onSubmit(formData);
      handleReset();
    } catch (err) {
      console.error('Error submitting expense:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      amount: '0.00',
      date: new Date().toISOString().split('T')[0],
      category: 'TRAVEL',
      description: '',
      receipts: []
    });
    setErrors({});
  };

  const handleCancel = () => {
    handleReset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-section">
            <h2>Submit New Expense</h2>
            <p>Fill in the expense details below</p>
          </div>
          <button className="modal-close" onClick={handleCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="expense-form">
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

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the expense purpose..."
              rows="4"
              className={errors.description ? 'error' : ''}
            ></textarea>
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="receipts">Upload Receipts (optional, multiple allowed)</label>
            <div
              className="file-upload-area"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('receipts-input').click()}
            >
              {formData.receipts && formData.receipts.length > 0 ? (
                <div className="file-selected-list">
                  {formData.receipts.map((file, idx) => (
                    <div key={idx} className="file-selected">
                      <span className="file-icon">📄</span>
                      <p className="file-name">{file.name}</p>
                      <p className="file-size">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <span className="upload-icon">⬆️</span>
                  <p className="upload-text">Click to upload receipts</p>
                  <p className="upload-hint">PNG, JPG, PDF (Max 5MB each)</p>
                </>
              )}
              <input
                type="file"
                id="receipts-input"
                name="receipts"
                onChange={handleFileChange}
                accept=".png,.jpg,.jpeg,.pdf"
                multiple
                style={{ display: 'none' }}
              />
            </div>
            {errors.receipts && <span className="error-text">{errors.receipts}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewExpenseModal;
