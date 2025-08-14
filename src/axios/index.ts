import axios from 'axios'

const axiosInstance = axios.create({
  //   baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
})
axiosInstance.interceptors.request.use((config) => {
  // config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
  return config
})
axiosInstance.interceptors.response.use((res) => {
  if (res.status === 200) {
    return res.data
  } else {
  }
})

function get<T>(url: string, params?: any): Promise<{ data: T }> {
  return axiosInstance.get(url, { params })
}
function post<T>(url: string, data?: any): Promise<{ data: T }> {
  return axiosInstance.post(url, data)
}

export { get, post }
