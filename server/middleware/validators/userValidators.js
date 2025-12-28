import { body } from "express-validator";

export const updateUserValidation = [
  body("name")
    .optional()
    .notEmpty()
    .withMessage("Name cannot be empty"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Valid email is required"),
];
