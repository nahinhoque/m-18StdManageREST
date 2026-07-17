// Catches any request to a route that doesn't exist
const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error); // forward to the error handler
};

export default notFound;