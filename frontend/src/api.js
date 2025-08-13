
import axios from 'axios'
const API_BASE = 'http://127.0.0.1:8000/api'
const api = axios.create({ baseURL: API_BASE })
api.interceptors.request.use(cfg => {
    const token = localStorage.getItem('access_token')
    if (token) cfg.headers.Authorization = `Bearer ${token}`
    return cfg
})
export default api
