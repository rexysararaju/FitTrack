import User from "../models/User.js";
import asyncHandler from "express-async-handler";

// ✅ GET all users (admin only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");

  res.json({
    count: users.length,
    users,
  });
});

// ✅ DELETE user (admin only)
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();

  res.json({
    message: "User deleted successfully",
  });
});
