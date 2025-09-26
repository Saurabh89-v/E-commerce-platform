import axios from "axios";

// 👇 Your backend is running on port 5000
const BASE_URL = "http://localhost:5000/api";

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});
