import express from "express";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../controllers/authController.js";

// ⭐ Validators
import {
  registerValidation,
  loginValidation,
} from "../middleware/validators/authValidators.js";

// ⭐ Validate middleware
import { validate } from "../middleware/validators/validate.js";

const router = express.Router();

// REGISTER
router.post("/register", registerValidation, validate, registerUser);

// LOGIN
router.post("/login", loginValidation, validate, loginUser);

// 🔁 REFRESH ACCESS TOKEN
router.post("/refresh", refreshAccessToken);

// 🚪 LOGOUT
router.post("/logout", logoutUser);

export default router;
