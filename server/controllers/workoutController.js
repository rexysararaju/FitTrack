import asyncHandler from "express-async-handler";
import * as workoutService from "../services/workoutService.js";

/**
 * Create workout
 */
export const createWorkout = asyncHandler(async (req, res) => {
  const workout = await workoutService.createWorkout(
    req.user.id,
    req.body
  );

  res.status(201).json(workout);
});

/**
 * Get all workouts
 */
export const getWorkouts = asyncHandler(async (req, res) => {
  const workouts = await workoutService.getWorkouts(req.user.id);
  res.json(workouts);
});

/**
 * Get single workout
 */
export const getWorkoutById = asyncHandler(async (req, res) => {
  const workout = await workoutService.getWorkoutById(
    req.user.id,
    req.params.id
  );

  res.json(workout);
});

/**
 * Update workout
 */
export const updateWorkout = asyncHandler(async (req, res) => {
  const workout = await workoutService.updateWorkout(
    req.user.id,
    req.params.id,
    req.body
  );

  res.json(workout);
});

/**
 * Delete workout
 */
export const deleteWorkout = asyncHandler(async (req, res) => {
  const result = await workoutService.deleteWorkout(
    req.user.id,
    req.params.id
  );

  res.json(result);
});

/**
 * Add exercise to workout
 */
export const addExercise = asyncHandler(async (req, res) => {
  const workout = await workoutService.addExercise(
    req.user.id,
    req.params.id,
    req.body
  );

  res.json(workout);
});

/**
 * Update exercise
 */
export const updateExercise = asyncHandler(async (req, res) => {
  const workout = await workoutService.updateExercise(
    req.user.id,
    req.params.id,
    req.params.exerciseId,
    req.body
  );

  res.json(workout);
});

/**
 * Delete exercise
 */
export const deleteExercise = asyncHandler(async (req, res) => {
  const workout = await workoutService.deleteExercise(
    req.user.id,
    req.params.id,
    req.params.exerciseId
  );

  res.json({
    message: "Exercise deleted",
    workout,
  });
});
