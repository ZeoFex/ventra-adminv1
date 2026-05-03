import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const api = axios.create({
  baseURL: '', // Using relative paths for our proxy
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const platformService = {
  getOverview: () => api.get('/api/platform/overview').then(res => res.data),
  getStats: () => api.get('/api/platform/stats').then(res => res.data),
  getBusinesses: () => api.get('/api/platform/businesses').then(res => res.data),
  getBusiness: (id: string) => api.get(`/api/platform/businesses/${id}`).then(res => res.data),
  getAuditLogs: () => api.get('/api/platform/audit-logs').then(res => res.data),
  getBillingSummary: () => api.get('/api/platform/billing/summary').then(res => res.data),
};

export const authService = {
  login: (credentials: any) => api.post('/api/auth/login', credentials).then(res => res.data),
};

export default api;
