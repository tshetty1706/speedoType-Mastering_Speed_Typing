import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
  getGoogleLoginUrl: () => `${api.defaults.baseURL}/auth/google`,
}

export const statsApi = {
  getMyStats: () => api.get('/stats/me'),
  getPerformanceOverview: (range = '7d') =>
    api.get('/stats/performance-overview', { params: { range } }),
}

export const typingApi = {
  saveResult: (payload) => api.post('/typing-results', payload),
  getHistory: (params) => api.get('/typing-results', { params }),
  getStats: () => api.get('/typing-results/stats'),
  getRecent: () => api.get('/typing-results/recent'),
}

export const userApi = {
  getSettings: () => api.get('/user/settings'),
  updateSettings: (payload) => api.patch('/user/settings', payload),
}

export const tracksApi = {
  getTracks: () => api.get('/tracks'),
}

export default api
