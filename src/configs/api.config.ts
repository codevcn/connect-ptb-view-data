import axios from "axios"

const API_KEY = import.meta.env.VITE_API_KEY
const API_URL = "https://connect-photobooth.io.vn/api/v1"

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
})
