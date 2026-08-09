import { Request, Response } from 'express';
import Booking from '../models/Booking';

// Get all bookings
export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Create a new booking
export const createBooking = async (req: Request, res: Response) => {
  try {
    const { user, title, date } = req.body;
    const newBooking = new Booking({ user, title, date });
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};