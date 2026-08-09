import { Response } from 'express';
import Booking from '../models/Booking';
import { AuthRequest } from '../middleware/authMiddleware';
import { Server } from 'http';

// Get all bookings - (කලින් තිබුණු විදිහටම තියන්න)
export const getBookings = async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Create a new booking - (මෙතන update කරන්න)
export const createBooking = async (req: AuthRequest, res: Response) => {
  try {
    const { title, date } = req.body;
    
    // Auth middleware එකෙන් එන user ID එක මෙතැනදී යොදාගනී
    const newBooking = new Booking({ 
      user: req.user.id, 
      title, 
      date 
    });
    
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};