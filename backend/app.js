
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jobApplicationRoutes from './routes/jobApplicationRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ],
  credentials: true
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'JobTrack API is running!'
  });
});

app.use('/api/job-applications', jobApplicationRoutes);

app.use(errorHandler);

export default app;
