import axios from 'axios';

const API = axios.create({
  baseURL: '/api/booking',
  headers: { 'Content-Type': 'application/json' },
});

// Search booking by Booking ID + Member ID
export const searchBooking = (bookingId, memberId) =>
  API.post('/search', { bookingId, memberId });

// Update seatPreference and bookingDuration
export const updateBooking = (bookingId, payload) =>
  API.put(`/update/${bookingId}`, payload);