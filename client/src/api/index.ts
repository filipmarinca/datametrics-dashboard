import api from '../lib/axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  organizationName: string;
}

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const { data } = await api.post('/api/auth/login', credentials);
    return data;
  },

  register: async (registerData: RegisterData) => {
    const { data } = await api.post('/api/auth/register', registerData);
    return data;
  },

  logout: async () => {
    // Clear local storage
    localStorage.removeItem('auth-storage');
  },
};

export const analyticsApi = {
  getDashboard: async (dateRange: string = '30d') => {
    const { data } = await api.get('/api/analytics/dashboard', {
      params: { dateRange },
    });
    return data;
  },

  getRevenue: async () => {
    const { data } = await api.get('/api/analytics/revenue');
    return data;
  },

  getUsers: async () => {
    const { data } = await api.get('/api/analytics/users');
    return data;
  },

  getConversions: async () => {
    const { data } = await api.get('/api/analytics/conversions');
    return data;
  },

  ingest: async (dataPoint: { type: string; value: number; metadata?: any }) => {
    const { data } = await api.post('/api/analytics/ingest', dataPoint);
    return data;
  },
};

export const dashboardsApi = {
  list: async () => {
    const { data } = await api.get('/api/dashboards');
    return data;
  },

  get: async (id: string) => {
    const { data } = await api.get(`/api/dashboards/${id}`);
    return data;
  },

  create: async (dashboard: any) => {
    const { data } = await api.post('/api/dashboards', dashboard);
    return data;
  },

  update: async (id: string, dashboard: any) => {
    const { data } = await api.put(`/api/dashboards/${id}`, dashboard);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/api/dashboards/${id}`);
  },

  share: async (id: string) => {
    const { data } = await api.post(`/api/dashboards/${id}/share`);
    return data;
  },
};

export const reportsApi = {
  list: async () => {
    const { data } = await api.get('/api/reports');
    return data;
  },

  get: async (id: string) => {
    const { data } = await api.get(`/api/reports/${id}`);
    return data;
  },

  create: async (report: any) => {
    const { data } = await api.post('/api/reports', report);
    return data;
  },

  update: async (id: string, report: any) => {
    const { data } = await api.put(`/api/reports/${id}`, report);
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/api/reports/${id}`);
  },

  export: async (id: string, format: 'pdf' | 'excel') => {
    const { data } = await api.post(`/api/reports/${id}/export`, { format });
    return data;
  },
};
