import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://fakestoreapi.com',
  // baseURL: '/eshop/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('[API Error]:', error)
    return Promise.reject(error)
  }
)

export default axiosInstance
