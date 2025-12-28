import Workout from "../models/Workout.js";

/**
 * Create workout
 */
export const createWorkout = async (userId, data) => {
  const { name, description, date, exercises } = data;

  if (!name) {
    throw new Error("Workout name is required");
  }

  const workout = await Workout.create({
    user: userId,
    name,
    description,
    date,
    exercises: exercises || [],
    duration: 0,
    steps: 0,
  });

  return workout;
};

/**
 * Get all workouts (sorted)
 */
export const getWorkouts = async (userId) => {
  return await Workout.find({ user: userId })
    .sort({ date: -1, createdAt: -1 });
};

/**
 * Get single workout
 */
export const getWorkoutById = async (userId, workoutId) => {
  const workout = await Workout.findOne({
    _id: workoutId,
    user: userId,
  });

  if (!workout) {
    throw new Error("Workout not found");
  }

  return workout;
};

/**
 * Update workout
 */
export const updateWorkout = async (userId, workoutId, updateData) => {
  const workout = await Workout.findOneAndUpdate(
    { _id: workoutId, user: userId },
    updateData,
    { new: true }
  );

  if (!workout) {
    throw new Error("Workout not found");
  }

  return workout;
};

/**
 * Delete workout
 */
export const deleteWorkout = async (userId, workoutId) => {
  const workout = await Workout.findOneAndDelete({
    _id: workoutId,
    user: userId,
  });

  if (!workout) {
    throw new Error("Workout not found");
  }

  return { message: "Workout deleted successfully" };
};

/**
 * Add exercise
 */
export const addExercise = async (userId, workoutId, exerciseData) => {
  const workout = await Workout.findOne({
    _id: workoutId,
    user: userId,
  });

  if (!workout) {
    throw new Error("Workout not found");
  }

  workout.exercises.push(exerciseData);
  recalculateTotals(workout);

  await workout.save();
  return workout;
};

/**
 * Update exercise
 */
export const updateExercise = async (
  userId,
  workoutId,
  exerciseId,
  exerciseData
) => {
  const workout = await Workout.findOne({
    _id: workoutId,
    user: userId,
  });

  if (!workout) {
    throw new Error("Workout not found");
  }

  const exercise = workout.exercises.id(exerciseId);
  if (!exercise) {
    throw new Error("Exercise not found");
  }

  Object.assign(exercise, exerciseData);
  recalculateTotals(workout);

  await workout.save();
  return workout;
};

/**
 * Delete exercise
 */
export const deleteExercise = async (userId, workoutId, exerciseId) => {
  const workout = await Workout.findOne({
    _id: workoutId,
    user: userId,
  });

  if (!workout) {
    throw new Error("Workout not found");
  }

  const exercise = workout.exercises.id(exerciseId);
  if (!exercise) {
    throw new Error("Exercise not found");
  }

  exercise.remove();
  recalculateTotals(workout);

  await workout.save();
  return workout;
};

/**
 * Helper: recalculate duration & steps
 */
const recalculateTotals = (workout) => {
  let totalDuration = 0;
  let totalSteps = 0;

  workout.exercises.forEach((ex) => {
    if (ex.duration) totalDuration += Number(ex.duration);
    if (ex.steps) totalSteps += Number(ex.steps);
  });

  workout.duration = totalDuration;
  workout.steps = totalSteps;
};
