import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import requestLogger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import studentRoutes from './routes/studentRoutes.js';

const app = express();

// Core middleware
app.use(cors()); // Enable CORS for all requests
app.use(express.json()); // Parse incoming JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies
app.use(requestLogger); // Apply the request logger middleware

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management API is running",
    data: {},
  });
});

// Routes
// Mount authentication routes at /api/auth
app.use("/api/auth", authRoutes);

// Mount student management routes at /api/students
app.use("/api/students", studentRoutes);

// 404 handler (must come after all valid routes)
app.use(notFound); // Handle requests to non-existent routes

// Central error handler (must be the last middleware)
app.use(errorHandler); // Catch and process all application errors

export default app; 