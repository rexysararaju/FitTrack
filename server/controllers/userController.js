import asyncHandler from "express-async-handler";
import * as userService from "../services/userService.js";

// 👤 Get current user profile
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await userService.getUserProfile(req.user.id);
  res.json(user);
});

// ✏️ Update user profile
export const updateUserProfile = asyncHandler(async (req, res) => {
  const updatedUser = await userService.updateUserProfile(
    req.user.id,
    req.body
  );

  res.json(updatedUser);
});

// 🖼 Upload profile image
export const uploadProfileImage = asyncHandler(async (req, res) => {
  const profilePic = await userService.uploadProfileImage(
    req.user.id,
    req.file
  );
  res.json({ profilePic });
});

// 👥 Get all users (admin)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
});
