import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import bookingRoutes from './routes/bookingRoutes';

dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/bookings', bookingRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('BookEase API is running...');
});

// Dynamic Port Handling (Prevents EADDRINUSE errors)
const startServer = (port: number, attempt = 1) => {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE' && attempt < 5) {
      const nextPort = port + 1;
      console.warn(`⚠️ Port ${port} is busy. Trying port ${nextPort}...`);
      startServer(nextPort, attempt + 1);
    } else {
      console.error(`❌ Failed to start server: ${error.message}`);
      process.exit(1);
    }
  });
};

startServer(PORT);import authRoutes from './routes/authRoutes';

// Existing middlewares යටතේ එකතු කරන්න
app.use('/api/auth', authRoutes);