import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
/**
 * Get current user profile
 */
export const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

/**
 * Update user profile
 */
export const updateUserProfile = async (userId, data) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  user.name = data.name || user.name;
  user.email = data.email || user.email;

  await user.save();

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
};

/**
 * Get all users (admin)
 */
export const getAllUsers = async () => {
  return await User.find({}).select("-password");
};

/**
 * Upload profile image
 */
export const uploadProfileImage = async (userId, file) => {
  if (!file) {
    throw new Error("No image uploaded");
  }

  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  const result = await cloudinary.v2.uploader.upload(
    `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
    {
      folder: "fitory/avatars",
    }
  );

  user.profilePic = result.secure_url;
  await user.save();

  return user.profilePic;
};
