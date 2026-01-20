import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to request headers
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

// Handle response errors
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

// Auth API
export const authAPI = {
  login: (username, password) =>
    apiClient.post('/auth/login', new URLSearchParams({ username, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    }),
  setPassword: (data) => apiClient.post('/auth/set-password', data),
  resetPassword: (data) => apiClient.post('/auth/reset-password', data),
};

// Expense API
export const expenseAPI = {
  list: (filters) => apiClient.get('/expenses', { params: filters }),
  create: (data) => apiClient.post('/expenses', data),
  get: (id) => apiClient.get(`/expenses/${id}`),
  update: (id, data) => apiClient.put(`/expenses/${id}`, data),
  delete: (id) => apiClient.delete(`/expenses/${id}`),
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/expenses/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Approval API
export const approvalAPI = {
  list: (filters) => apiClient.get('/approvals', { params: filters }),
  get: (id) => apiClient.get(`/approvals/${id}`),
  approve: (id, data) => apiClient.post(`/approvals/${id}/approve`, data),
  reject: (id, data) => apiClient.post(`/approvals/${id}/reject`, data),
};

// Reports API
export const reportsAPI = {
  summary: (filters) => apiClient.get('/reports/summary', { params: filters }),
  expenses: (filters) => apiClient.get('/reports/expenses', { params: filters }),
};

// Notification API
export const notificationAPI = {
  list: () => apiClient.get('/notifications'),
  markAsRead: (id) => apiClient.put(`/notifications/${id}/read`),
};

// User API
export const userAPI = {
  getCurrentUser: () => apiClient.get('/auth/me'),
  getUsers: () => apiClient.get('/admin/users'),
  createUser: (data) => apiClient.post('/admin/users', data),
  updateUser: (id, data) => apiClient.put(`/admin/users/${id}`, data),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),
};

// Admin API (matches backend admin endpoints)
export const adminAPI = {
  createUser: (data) => apiClient.post('/admin/users/create', data),
  getNextEmployeeId: () => apiClient.get('/admin/users/next-employee-id'),
  resendInvitation: (userId) => apiClient.post(`/admin/users/${userId}/resend-invitation`),
  getAllUsers: () => apiClient.get('/admin/users'),
  getUser: (userId) => apiClient.get(`/admin/users/${userId}`),
  deleteUser: (userId) => apiClient.delete(`/admin/users/${userId}`),
  toggleActive: (userId) => apiClient.put(`/admin/users/${userId}/toggle-active`),
  toggleClaimPermission: (userId) => apiClient.put(`/admin/users/${userId}/toggle-claim-permission`),
  updateRole: (userId, role) => apiClient.put(`/admin/users/${userId}/update-role`, { role }),
  updateGrade: (userId, grade) => apiClient.put(`/admin/users/${userId}/update-grade`, { grade }),
  getSystemStats: () => apiClient.get('/admin/system-stats'),
};
export default apiClient;
