import asyncHandler from "express-async-handler";
import * as workoutTemplateService from "../services/workoutTemplateService.js";

// ➕ Create workout template
export const createTemplate = asyncHandler(async (req, res) => {
  const template = await workoutTemplateService.createTemplate(
    req.user?.id || null,
    req.body
  );

  res.status(201).json(template);
});

// 📚 Get all templates (global + user)
export const getTemplates = asyncHandler(async (req, res) => {
  const templates = await workoutTemplateService.getTemplates(req.user.id);
  res.json(templates);
});

// 📄 Get template by ID
export const getTemplateById = asyncHandler(async (req, res) => {
  const template = await workoutTemplateService.getTemplateById(
    req.params.id
  );

  res.json(template);
});

// ❌ Delete template (owner only)
export const deleteTemplate = asyncHandler(async (req, res) => {
  const result = await workoutTemplateService.deleteTemplate(
    req.user.id,
    req.params.id
  );

  res.json(result);
});
