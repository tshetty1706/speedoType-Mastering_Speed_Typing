import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const authApi = {
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
  getGoogleLoginUrl: () => `${api.defaults.baseURL}/auth/google`,
}

export const statsApi = {
  getStats: () => api.get('/stats'),
}

export const tracksApi = {
  getTracks: () => api.get('/tracks'),
}

export default api
