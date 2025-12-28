import express from "express";
import {
  createTemplate,
  getTemplates,
  getTemplateById,
  deleteTemplate
} from "../controllers/workoutTemplateController.js";

import { protect } from "../middleware/authMiddleware.js";

// ⭐ Import template validators
import { createTemplateValidation } from "../middleware/validators/templateValidators.js";

// ⭐ Import validate middleware
import { validate } from "../middleware/validators/validate.js";

const router = express.Router();

// CREATE TEMPLATE
router.post(
  "/",
  protect,
  createTemplateValidation,
  validate,
  createTemplate
);

// GET ALL TEMPLATES
router.get("/", protect, getTemplates);

// GET ONE TEMPLATE
router.get("/:id", protect, getTemplateById);

// DELETE TEMPLATE
router.delete("/:id", protect, deleteTemplate);

export default router;
