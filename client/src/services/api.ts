import axios from 'axios';

// Server එක run වෙන port එක අනුව baseURL එක යොදන්න (දැනට port 5004)
const API = axios.create({
  baseURL: 'http://localhost:5004/api',
});

export const fetchBookings = async () => {
  const response = await API.get('/bookings');
  return response.data;
};

export const createBooking = async (bookingData: { user: string; title: string; date: string }) => {
  const response = await API.post('/bookings', bookingData);
  return response.data;
};