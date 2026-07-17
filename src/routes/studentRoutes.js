import express from 'express';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
} from '../controllers/studentController.js'; // Import student controller functions
import { protect } from '../middleware/auth.js'; // Import authentication middleware for route protection

const router = express.Router(); // Create a new router instance

// Define protected route to Create a new student
router.post('/', protect, createStudent);

// Define route to get all students
router.get('/', getAllStudents);

// Define route to get a specific student by ID
router.get('/:id', getStudentById);

// Define protected route to update a student by ID
router.put('/:id', protect, updateStudent);

// Define protected route to delete a student by ID
router.delete('/:id', protect, deleteStudent);

export default router; 