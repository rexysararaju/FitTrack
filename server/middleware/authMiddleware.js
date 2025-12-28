import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      return next(); // continue to controller
    } catch (error) {
      // invalid or expired token
      error.statusCode = 401;
      error.message = "Not authorized, invalid token";
      return next(error); // send to global error handler
    }
  }

  // no token provided
  const error = new Error("No token, authorization denied");
  error.statusCode = 401;
  return next(error);
};

// ✅ ADD THIS
export const adminOnly = (req, res, next) => {
  if (!req.user) {
    const err = new Error("Not authorized");
    err.statusCode = 401;
    return next(err);
  }

  if (req.user.role !== "admin") {
    const err = new Error("Access denied: Admins only");
    err.statusCode = 403;
    return next(err);
  }

  next();
};