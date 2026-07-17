import mongoose from 'mongoose';
import Student from '../models/student.js';
import { successResponse, errorResponse } from '../utils/response.js';

// @desc    Create a new student
// @route   POST /api/students
// Define function to create a new student
export const createStudent = async (req, res, next) => {
  try {
    // Create a student document in the database
    const student = await Student.create(req.body);
    return successResponse(res, 201, 'Student created successfully', student);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all students
// @route   GET /api/students
// Define function to fetch all students
export const getAllStudents = async (req, res, next) => {
  try {
    // Retrieve students sorted by newest first
    const students = await Student.find().sort({ createdAt: -1 });
    return successResponse(res, 200, 'Students fetched successfully', students);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single student by ID
// @route   GET /api/students/:id
// Define function to fetch a student by ID
export const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) { // Validate MongoDB ID format
      return errorResponse(res, 400, 'Invalid student ID');
    }

    const student = await Student.findById(id); // Find student by ID

    if (!student) { // Check if student exists
      return errorResponse(res, 404, 'Student not found');
    }

    return successResponse(res, 200, 'Student fetched successfully', student);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a student
// @route   PUT /api/students/:id
// Define function to update a student
export const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) { // Validate MongoDB ID format
      return errorResponse(res, 400, 'Invalid student ID');
    }
    // Update student document
    const student = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) { // Check if student exists
      return errorResponse(res, 404, 'Student not found');
    }

    return successResponse(res, 200, 'Student updated successfully', student);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
// Define function to delete a student
export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, 400, 'Invalid student ID');
    }
    // Delete student document
    const student = await Student.findByIdAndDelete(id);

    if (!student) { // Check if student exists
      return errorResponse(res, 404, 'Student not found');
    }

    return successResponse(res, 200, 'Student deleted successfully', student);
  } catch (error) {
    next(error);
  }
};

// Define registration function for students
const register = async (req, res, next) => {
  try {
    const { email } = req.body;
    // Check for existing student with same email
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) { // If exists, return error
      return errorResponse(
        res,
        400,
        "A student with this email already exists"
      );
    }

    // Create new student document
    const student = await Student.create(req.body);
    // Generate token for the student
    const token = generateToken(student);

    return successResponse(res, 201, "Student registered successfully", { // Return success response
      student: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        role: student.role,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Log in an existing student
// @route   POST /api/auth/login
export const login = async (req, res, next) => {
  try { // Start of try-catch block
    const { email, password } = req.body;

    if (!email || !password) { // Validate input presence
      return errorResponse(res, 400, "Email and password are required");
    }
    // Find student and include hidden password field
    const student = await Student.findOne({ email }).select("+password");
    // Validate credentials
    if (!student || !(await student.comparePassword(password))) {
      return errorResponse(res, 401, "Invalid email or password");
    }

    const token = generateToken(student); // Generate auth token

    return successResponse(res, 200, "Login successful", { // Return success response
      student: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        role: student.role,
      },
      token,
    });
  } catch (error) { // Catch errors
    next(error);
  }
};

// @desc    Get the currently logged-in student's profile
// @route   GET /api/auth/me
export const getMe = async (req, res, neexportxt) => {
  try {
    // Fetch student by ID from request object
    const student = await Student.findById(req.student.id);

    if (!student) { // Check if student exists
      return errorResponse(res, 404, "Student not found");
    }

    return successResponse(
      res,
      200,
      "Current student fetched successfully",
      student
    );
  } catch (error) {
    next(error);
  }
};