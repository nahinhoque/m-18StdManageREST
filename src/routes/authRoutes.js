import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router(); // Create a new router instance

// Define route for user registration
router.post("/register", register);

// Define route for user login
router.post("/login", login);

// Define protected route to get current user details
router.get("/me", protect, getMe);

export default router; 