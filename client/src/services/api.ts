import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Pass token in headers for protected requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const registerUser = async (userData: any) => {
  const response = await API.post('/auth/register', userData);
  return response.data;
};

export const loginUser = async (userData: any) => {
  const response = await API.post('/auth/login', userData);
  return response.data;
};

export const createBooking = async (bookingData: any) => {
  const response = await API.post('/bookings', bookingData);
  return response.data;
};

export const fetchBookings = async () => {
  const response = await API.get('/bookings');
  return response.data;
};