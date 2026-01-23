import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('user_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle responses
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user_token');
      localStorage.removeItem('user_email');
      localStorage.removeItem('user_role');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: async (email, password) => {
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);
    
    const response = await apiClient.post('/auth/login', params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return response.data;
  },

  // Request password reset
  forgotPassword: async (email) => {
    // POST to /auth/forgot-password (backend should handle sending email/OTP)
    return apiClient.post('/auth/forgot-password', { email });
  },

  // Reset password using OTP
  resetPassword: async (email, otp, newPassword, confirmPassword) => {
    // POST to /auth/reset-password
    return apiClient.post('/auth/reset-password', {
      email,
      otp,
      new_password: newPassword,
      confirm_password: confirmPassword,
    });
  },
};

// Expense APIs
export const expenseAPI = {
  // Get employee's expenses
  getMyExpenses: async (skip = 0, limit = 50) => {
    const response = await apiClient.get('/expenses/my-expenses', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Submit new expense
  submitExpense: async (formData) => {
    // If multiple receipts, use /claim-multi, else use /claim
    const receipts = formData.receipts || [];
    if (receipts.length > 1) {
      // Multi-bill endpoint
      const data = new FormData();
      // For now, use the same values for all bills (can be extended for per-bill fields)
      data.append('categories', formData.category);
      data.append('amounts', formData.amount);
      data.append('expense_dates', formData.date);
      data.append('descriptions', formData.description);
      receipts.forEach(file => data.append('bill_files', file));
      // Add optional fields if needed
      // data.append('is_self_declaration', 'false');
      const response = await apiClient.post('/expenses/claim-multi', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } else {
      // Single-bill endpoint
      const data = new FormData();
      data.append('description', formData.description);
      data.append('amount', formData.amount);
      data.append('expense_date', formData.date);
      data.append('category', formData.category);
      data.append('is_self_declaration', 'false');
      if (receipts.length === 1) {
        data.append('bill_file', receipts[0]);
      }
      const response = await apiClient.post('/expenses/claim', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    }
  },

  // Delete expense
  deleteExpense: async (expenseId) => {
    const response = await apiClient.delete(`/expenses/${expenseId}`);
    return response.data;
  },

  // Get expense detail
  getExpenseDetail: async (expenseId) => {
    const response = await apiClient.get(`/expenses/${expenseId}`);
    return response.data;
  },

  // Update expense
  updateExpense: async (expenseId, formData) => {
    const data = new FormData();
    
    if (formData.description) data.append('description', formData.description);
    if (formData.amount) data.append('amount', formData.amount);
    if (formData.date) data.append('expense_date', formData.date);
    if (formData.category) data.append('category', formData.category);
    
    if (formData.receipt) {
      data.append('bill_file', formData.receipt);
    }

    const response = await apiClient.put(`/expenses/${expenseId}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

// Approval APIs
export const approvalAPI = {
  // Get pending approvals for manager/finance
  getPendingApprovals: async (skip = 0, limit = 50) => {
    const response = await apiClient.get('/approvals/pending', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Get approved expenses
  getApprovedExpenses: async (skip = 0, limit = 50) => {
    const response = await apiClient.get('/approvals/approved', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Get rejected expenses
  getRejectedExpenses: async (skip = 0, limit = 50) => {
    const response = await apiClient.get('/approvals/rejected', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Approve expense
  approveExpense: async (expenseId, comments = '') => {
    const response = await apiClient.post(`/approvals/${expenseId}/approve`, {
      comments,
    });
    return response.data;
  },

  // Reject expense
  rejectExpense: async (expenseId, reason) => {
    const response = await apiClient.post(`/approvals/${expenseId}/reject`, {
      comments: reason,
    });
    return response.data;
  },
};

// Notification APIs
export const notificationAPI = {
  // Get my notifications
  getMyNotifications: async (unreadOnly = false, skip = 0, limit = 50) => {
    const response = await apiClient.get('/notifications/my-notifications', {
      params: { unread_only: unreadOnly, skip, limit },
    });
    return response.data;
  },

  // Get unread count (lightweight)
  getUnreadCount: async () => {
    const response = await apiClient.get('/notifications/unread-count');
    return response.data;
  },

  // Mark single notification as read
  markAsRead: async (notificationId) => {
    const response = await apiClient.put(`/notifications/${notificationId}/read`);
    return response.data;
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await apiClient.put('/notifications/mark-all-read');
    return response.data;
  },

  // Delete a notification
  deleteNotification: async (notificationId) => {
    const response = await apiClient.delete(`/notifications/${notificationId}`);
    return response.data;
  },

  // Clear all notifications
  clearAll: async () => {
    const response = await apiClient.delete('/notifications/clear-all');
    return response.data;
  },

  // Get notification stats
  getStats: async () => {
    const response = await apiClient.get('/notifications/notification-stats');
    return response.data;
  },
};

export default apiClient;
