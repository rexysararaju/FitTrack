import { body } from "express-validator";

// Helper to normalize "YYYY-MM-DD" safely to avoid timezone shifting
const normalizeDate = (value) => {
  if (!value) return value;

  // If input is only YYYY-MM-DD, attach midnight
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(value + "T00:00:00");
  }

  return new Date(value);
};

// -------------------------------
// CREATE WORKOUT VALIDATION
// -------------------------------
export const createWorkoutValidation = [
  body("name")
    .notEmpty()
    .withMessage("Workout name is required"),

  body("date")
    .optional()
    .custom((value) => {
      const date = normalizeDate(value);

      // Invalid date check
      if (isNaN(date.getTime())) {
        throw new Error("Invalid date format");
      }

      const now = new Date();

      // Future date check
      if (date > now) {
        throw new Error("Date cannot be in the future");
      }

      // Too old (> 20 years ago)
      const twentyYearsAgo = new Date();
      twentyYearsAgo.setFullYear(twentyYearsAgo.getFullYear() - 20);

      if (date < twentyYearsAgo) {
        throw new Error("Date is too old (max 20 years allowed)");
      }

      return true;
    }),

  body("exercises")
    .optional()
    .isArray()
    .withMessage("Exercises must be an array"),
];

// -------------------------------
// UPDATE WORKOUT VALIDATION
// -------------------------------
export const updateWorkoutValidation = [
  body("name")
    .optional()
    .notEmpty()
    .withMessage("Name cannot be empty"),

  body("date")
    .optional()
    .custom((value) => {
      const date = normalizeDate(value);

      if (isNaN(date.getTime())) {
        throw new Error("Invalid date format");
      }

      const now = new Date();

      if (date > now) {
        throw new Error("Date cannot be in the future");
      }

      const twentyYearsAgo = new Date();
      twentyYearsAgo.setFullYear(twentyYearsAgo.getFullYear() - 20);

      if (date < twentyYearsAgo) {
        throw new Error("Date is too old (max 20 years allowed)");
      }

      return true;
    }),

  body("exercises")
    .optional()
    .isArray()
    .withMessage("Exercises must be an array"),
];

// -------------------------------
// ADD EXERCISE VALIDATION
// -------------------------------
export const addExerciseValidation = [
  body("name")
    .notEmpty()
    .withMessage("Exercise name is required"),

  body("duration")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Duration must be a non-negative number"),

  body("steps")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Steps must be a non-negative integer"),
];


/*
===========================================
WORKOUT VALIDATION – TEST CASES COMPLETED
===========================================

✓ TEST 1 — Missing workout name
  - Body: { "date": "2025-01-20" }
  - Expected: "Workout name is required"

✓ TEST 2 — Invalid date format
  - Body: { "name": "Leg Day", "date": "15-2025-01" }
  - Expected: "Invalid date format"

✓ TEST 3 — Future date
  - Body: { "name": "Chest Day", "date": "2035-05-01" }
  - Expected: "Date cannot be in the future"

✓ TEST 4 — Date older than 20 years
  - Body: { "name": "Old Workout", "date": "1990-01-01" }
  - Expected: "Date is too old (max 20 years allowed)"

✓ TEST 5 — Auto timezone normalization ("YYYY-MM-DD")
  - Body: { "name": "Shoulder Day", "date": "2024-12-12" }
  - Expected: stored as ISO string (correct)

✓ TEST 6 — Exercises must be an array
  - Body: { "name": "Test", "exercises": "wrong type" }
  - Expected: "Exercises must be an array"

✓ TEST 7 — Add exercise missing name
  - Body: { "duration": 10 }
  - Expected: "Exercise name is required"

✓ TEST 8 — Negative exercise values blocked
  - Body: { "name": "Run", "steps": -10 }
  - Expected: "Steps must be a non-negative integer"

✓ TEST 9 — Update workout with invalid date
  - Body: { "date": "invalid" }
  - Expected: "Invalid date format"

✓ TEST 10 — Valid workout creation/update
  - Body: valid fields
  - Expected: success (201/200 response)

All tests passed successfully.
===========================================
*/
