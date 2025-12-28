/**
 * AUTH CONTROLLER – TOKEN-BASED AUTHENTICATION (SECURE VERSION)
 *
 * TOKEN STRATEGY:
 * 1. ACCESS TOKEN (Short-lived – 15 minutes)
 *    - Used to access protected API routes
 *    - Sent in Authorization header
 *
 * 2. REFRESH TOKEN (Long-lived – 7 days)
 *    - Stored in HTTP-only cookie (NOT accessible via JS)
 *    - Used only to generate new access tokens
 *
 * WHY HTTP-ONLY COOKIES:
 * - Protect refresh tokens from XSS attacks
 * - JavaScript cannot read or steal the token
 *
 * AUTH FLOW:
 * - Login → access token returned + refresh token set as cookie
 * - Access token expires → frontend calls /refresh
 * - Server reads refresh token from cookie
 * - New access token issued (no re-login)
 * - Logout clears refresh token cookie
 */

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

/* ============================
   REGISTER USER
   - Creates new user
   - Issues tokens (same logic as login)
============================ */
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Prevent duplicate accounts
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Hash password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "user",
  });

  // Generate tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Store refresh token in DB
  user.refreshToken = refreshToken;
  await user.save();

  // Set refresh token as HTTP-only cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  res.status(201).json({
    message: "User registered successfully",
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

/* ============================
   LOGIN USER
   - Validates credentials
   - Issues new tokens
   - Sets refresh token in HTTP-only cookie
============================ */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  // Generate tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token in DB
  user.refreshToken = refreshToken;
  await user.save();

  // ✅ Store refresh token securely as HTTP-only cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", //You only change sameSite inside res.cookie() in login and register — keep "lax" for localhost, switch to "none" + secure: true for production.
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    message: "Login successful",
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

/* ============================
   REFRESH ACCESS TOKEN
   - Reads refresh token from HTTP-only cookie
   - Issues new access token
============================ */
export const refreshAccessToken = asyncHandler(async (req, res) => { 
  const refreshToken = req.cookies.refreshToken;

  // No refresh token → force login
  if (!refreshToken) {
    res.status(401);
    throw new Error("Refresh token missing");
  }

  // Verify refresh token
  const decoded = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET
  );

  const user = await User.findById(decoded.id);

  // Ensure token matches DB
  if (!user || user.refreshToken !== refreshToken) {
    res.status(403);
    throw new Error("Invalid refresh token");
  }

  // Issue new access token
  const newAccessToken = generateAccessToken(user._id);

  res.json({
    accessToken: newAccessToken,
  });
});

/* ============================
   LOGOUT USER
   - Clears refresh token cookie
   - Invalidates refresh token in DB
============================ */
export const logoutUser = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (refreshToken) {
    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = null;
      await user.save();
    }
  }

  // Remove refresh token cookie
  res.clearCookie("refreshToken");

  res.json({
    message: "Logged out successfully",
  });
});


//I store refresh tokens in HTTP-only cookies to prevent XSS attacks while keeping access tokens short-lived and client-controlled.