import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import cors from 'cors';

import authRoutes from './routes/auth.js';
import aiRoutes from './routes/ai.js';

dotenv.config();
console.log("OPENAI_API_KEY:", process.env.OPENAI_API_KEY); // DEBUG: check key

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000", // frontend runs on port 3000
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  