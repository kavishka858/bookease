import express from 'express';
import { getBookings, createBooking } from '../controllers/bookingController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// protect middleware එක routes වලට එකතු කිරීම
router.get('/', protect, getBookings);
router.post('/', protect, createBooking);

export default router;