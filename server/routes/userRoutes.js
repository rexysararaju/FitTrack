import express from "express";
import { 
  getUserProfile, 
  getAllUsers, 
  updateUserProfile 
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { uploadProfileImage } from "../controllers/userController.js";


// ⭐ Import validation middleware
import { updateUserValidation } from "../middleware/validators/userValidators.js";
import { validate } from "../middleware/validators/validate.js";

const router = express.Router();

// Get all users
router.get("/", protect, getAllUsers);

// Get logged-in user's profile
router.get("/profile", protect, getUserProfile);

// Update profile
router.put(
  "/profile",
  protect,
  updateUserValidation,  // ⭐ validate body fields
  validate,              // ⭐ check validation result
  updateUserProfile
);
// Upload profile avatar
router.put(
  "/profile/avatar",
  protect,
  upload.single("avatar"),
  uploadProfileImage
);


export default router;
