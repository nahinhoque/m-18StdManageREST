// import jwt from 'jsonwebtoken';
// import { errorResponse } from '../utils/response.js';

// // Verifies the "Authorization: Bearer <token>" header and attaches
// // the decoded payload (id, role) to req.user for downstream handlers.
// export const protect = (req, res, next) => {
//   let token;

//   const authHeader = req.headers.authorization;

//   if (authHeader && authHeader.startsWith("Bearer ")) {
//     token = authHeader.split(" ")[1];
//   }

//   if (!token) {
//     return errorResponse(res, 401, "Not authorized, no token provided");
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded; // { id, role }
//     next();
//   } catch (error) {
//     return errorResponse(res, 401, "Not authorized, token invalid or expired");
//   }
// };

// // Restricts a route to specific roles, e.g. authorize("admin")
// // Must be used after `protect`, since it relies on req.user.
// export const authorize = (...roles) => {
//   return (req, res, next) => {
//     if (!req.user || !roles.includes(req.user.role)) {
//       return errorResponse(
//         res,
//         403,
//         "You do not have permission to perform this action"
//       );
//     }
//     next();
//   };
// };






import jwt from 'jsonwebtoken';
import { errorResponse } from '../utils/response.js';

// Verifies the "Authorization: Bearer <token>" header and attaches
// the decoded payload (id, role) to req.admin for downstream handlers.
export const protect = (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    return errorResponse(res, 401, "Not authorized, no token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // { id, role }
    next();
  } catch (error) {
    return errorResponse(res, 401, "Not authorized, token invalid or expired");
  }
};