import express from "express";
import { getAllUsers, deleteUser } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all users
router.get("/users", protect, adminOnly, getAllUsers);

// DELETE user
router.delete("/users/:id", protect, adminOnly, deleteUser);


export default router;
