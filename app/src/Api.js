import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // عدّل المنفذ إذا غيرته
  withCredentials: true, // لو في JWT أو كوكيز
});

export default api;
