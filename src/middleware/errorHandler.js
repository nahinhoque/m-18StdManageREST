// Central error handler — every controller/middleware forwards errors here
// via next(error), so responses always stay in the same { success, message } shape.
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server Error";

  // Mongoose validation error (e.g. missing required field, bad format)
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Mongoose duplicate key error (e.g. email already exists)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} '${err.keyValue[field]
      }' already exists`;
  }

  // Mongoose invalid ObjectId (CastError)
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  console.error(`${err.stack || err}`);

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;