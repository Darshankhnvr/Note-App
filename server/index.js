import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import noteRoutes from './routes/noteRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. MIDDLEWARE (Must come BEFORE routes)
app.use(cors());          // Allows frontend to talk to backend
app.use(express.json());  // Parses JSON data sent in req.body

// 2. ROUTES
app.use('/api/notes', noteRoutes);

// 3. DATABASE CONNECTION
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB Atlas");
        // Start server only after DB connection is successful
        app.listen(PORT, () => {
            console.log(`Server is running on: http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err);
    });