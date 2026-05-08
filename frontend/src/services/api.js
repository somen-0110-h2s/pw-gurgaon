import axios from 'axios'

const API_BASE = '/api'

const api = axios.create({ baseURL: API_BASE, timeout: 10000 })

export const destinationsApi = {
  getAll: (params) => api.get('/destinations', { params }),
  getById: (id) => api.get(`/destinations/${id}`),
  getTrending: () => api.get('/destinations/featured/trending'),
}

export const tripsApi = {
  getAll: () => api.get('/trips'),
  getById: (id) => api.get(`/trips/${id}`),
  create: (data) => api.post('/trips', data),
  update: (id, data) => api.put(`/trips/${id}`, data),
  delete: (id) => api.delete(`/trips/${id}`),
}

export const itineraryApi = {
  generate: (data) => api.post('/itinerary/generate', data),
  updateDay: (data) => api.post('/itinerary/update-day', data),
  getWeather: (destination) => api.get(`/itinerary/weather/${encodeURIComponent(destination)}`),
}

export default api
