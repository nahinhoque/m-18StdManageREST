import Admin from '../models/Admin.js';
import { generateToken } from '../utils/generateToken.js';
import { successResponse, errorResponse } from '../utils/response.js';

// @desc    Register a new admin account
// @route   POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email }); // Check if an admin with this email already exists
    if (existingAdmin) { // If admin exists, return an error response
      return errorResponse(res, 400, "An admin with this email already exists");
    }
    // Create a new admin document in the database
    const admin = await Admin.create({ name, email, password });
    const token = generateToken(admin); // Generate a JWT token for the newly registered admin

    return successResponse(res, 201, "Admin registered successfully", {
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token,
    });
  } catch (error) {
    next(error); // Pass the error to the global error handler
  }
};

// @desc    Log in an existing admin
// @route   POST /api/auth/login
export const login = async (req, res, next) => {
  try { // Start of try-catch block
    const { email, password } = req.body;

    if (!email || !password) { // Validate presence of email and password
      return errorResponse(res, 400, "Email and password are required");
    }

    const admin = await Admin.findOne({ email }).select("+password"); // Find admin by email and explicitly include the password field

    if (!admin || !(await admin.comparePassword(password))) { // Validate admin existence and password match
      return errorResponse(res, 401, "Invalid email or password");
    }

    const token = generateToken(admin); // Generate a JWT token for the logged-in admin

    return successResponse(res, 200, "Login successful", {
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      token,
    });
  } catch (error) {
    next(error)
  }
};

// @desc    Get the currently logged-in admin's profile
// @route   GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    // Find the admin by ID extracted from the auth middleware 
    const admin = await Admin.findById(req.admin.id);

    if (!admin) { // Check if the admin exists
      return errorResponse(res, 404, "Admin not found");
    };

    return successResponse(res, 200, "Current admin fetched successfully", admin);
  } catch (error) {
    next(error);
  }
};