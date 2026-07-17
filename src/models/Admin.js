import mongoose from 'mongoose'; // Import mongoose library
import bcrypt from 'bcryptjs'; // Import bcrypt for password hashing

// Define the structure of the Admin document
const adminSchema = new mongoose.Schema({
  // Name field with validation
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [3, "Name must be at least 3 characters long"],
  },
  // Email field with unique constraint and format validation
  email: {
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
  // Password field with minimum length and hidden by default
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
    select: false,
  },
  // Role field restricted to specific values
  role: {
    type: String,
    enum: ["admin"],
    default: "admin",
  },
  // Timestamp for record creation
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Middleware to hash the password before saving it to the database
adminSchema.pre("save", async function (next) {
  // Skip if password was not changed
  if (!this.isModified("password")) return next();

  // Generate salt and hash the password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare provided password with the hashed one
adminSchema.methods.comparePassword = async function (candidatePassword) {
  // Use bcrypt to compare
  return bcrypt.compare(candidatePassword, this.password);
};

// Create the model based on the schema
const Admin = mongoose.model("Admin", adminSchema);

// Export the model for use in other files
export default Admin;