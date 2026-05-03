import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';
import type {
  PlatformOverview,
  PlatformStats,
  PlatformBusinessListResponse,
  PlatformBusinessDetail,
  PlatformBillingSummary,
} from '../types';

const api = axios.create({
  baseURL: '', // Using relative paths for our proxy
  timeout: 60_000,
  headers: {
    // Avoid stale 304 + empty body edge cases when revalidating platform lists
    'Cache-Control': 'no-cache',
    Pragma: 'no-cache',
  },
});

api.interceptors.request.use((config) => {
  const isLogin = String(config.url || '').includes('superadmin/auth/login');
  const token = useAuthStore.getState().token;
  if (token && !isLogin) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const platformService = {
  getOverview: () => api.get<PlatformOverview>('/api/platform/overview').then((res) => res.data),
  getStats: () => api.get<PlatformStats>('/api/platform/stats').then((res) => res.data),
  getBusinesses: (params?: { offset?: number; limit?: number }) =>
    api
      .get<PlatformBusinessListResponse>('/api/platform/businesses', {
        params: {
          ...(params?.offset != null ? { offset: params.offset } : {}),
          ...(params?.limit != null ? { limit: params.limit } : {}),
        },
      })
      .then((res) => res.data),
  getBusiness: (id: string) =>
    api.get<PlatformBusinessDetail>(`/api/platform/businesses/${id}`).then((res) => res.data),
  getAuditLogs: () => api.get('/api/platform/audit-logs').then(res => res.data),
  getBillingSummary: () =>
    api.get<PlatformBillingSummary>('/api/platform/billing/summary').then((res) => res.data),
};

export const authService = {
  login: (credentials: unknown) =>
    api.post('/api/superadmin/auth/login', credentials).then((res) => res.data),
  logout: () => api.post('/api/superadmin/auth/logout').then((res) => res.data),
  session: () => api.get('/api/superadmin/auth/session').then((res) => res.data),
};

export default api;
