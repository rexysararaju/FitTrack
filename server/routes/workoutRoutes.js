import express from "express";
import {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  addExercise,
  updateExercise,
  deleteExercise
} from "../controllers/workoutController.js";

import { protect } from "../middleware/authMiddleware.js";

// ⭐ import validators
import {
  createWorkoutValidation,
  updateWorkoutValidation,
  addExerciseValidation
} from "../middleware/validators/workoutValidators.js";

import { validate } from "../middleware/validators/validate.js";

const router = express.Router();

// Create workout
router.post(
  "/",
  protect,
  createWorkoutValidation,
  validate,
  createWorkout
);

// Get all workouts
router.get("/", protect, getWorkouts);

// Get one workout
router.get("/:id", protect, getWorkoutById);

// Update workout
router.put(
  "/:id",
  protect,
  updateWorkoutValidation,
  validate,
  updateWorkout
);

// Delete workout
router.delete("/:id", protect, deleteWorkout);

// Add exercise
router.post(
  "/:id/exercises",
  protect,
  addExerciseValidation,
  validate,
  addExercise
);

// Update exercise
router.put("/:id/exercises/:exerciseId", protect, updateExercise);

// Delete exercise
router.delete("/:id/exercises/:exerciseId", protect, deleteExercise);

export default router;
