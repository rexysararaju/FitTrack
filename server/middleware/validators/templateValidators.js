import { body } from "express-validator";

export const createTemplateValidation = [
  body("name")
    .notEmpty()
    .withMessage("Template name is required"),

  body("exercises")
    .optional()
    .isArray()
    .withMessage("Exercises must be an array"),
];
