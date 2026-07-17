import mongoose from 'mongoose'; // Import mongoose library

const studentSchema = new mongoose.Schema({ // Define the structure of the student document
  fullName: { // Full name field with validation
    type: String,
    required: [true, "Full name is required"],
    trim: true,
    minlength: [3, "Full name must be at least 3 characters long"],
  },
  email: { // Email field with unique constraint, formatting, and regex validation
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Please enter a valid email address",
    ],
  },
  phoneNumber: { // Phone number field with regex validation
    type: String,
    required: [true, "Phone number is required"],
    trim: true,
    match: [/^[0-9+\-\s]{7,15}$/, "Please enter a valid phone number"],
  },
  course: { // Course field with required validation
    type: String,
    required: [true, "Course is required"],
    trim: true,
  },
  department: { // Department field with required validation
    type: String,
    required: [true, "Department is required"],
    trim: true,
  },
  semester: { // Semester field with range validation
    type: Number,
    required: [true, "Semester is required"],
    min: [1, "Semester must be at least 1"],
    max: [12, "Semester cannot be more than 12"],
  },
  address: { // Address field with required validation
    type: String,
    required: [true, "Address is required"],
    trim: true,
  },
  createdAt: { // Timestamp for record creation
    type: Date,
    default: Date.now,
  },
});

const Student = mongoose.model("Student", studentSchema); // Create the model based on the schema

export default Student;