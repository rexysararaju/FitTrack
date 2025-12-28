import WorkoutTemplate from "../models/WorkoutTemplate.js";

/**
 * Create workout template
 */
export const createTemplate = async (userId, data) => {
  const { name, exercises } = data;

  if (!name) {
    throw new Error("Template name is required");
  }

  return await WorkoutTemplate.create({
    name,
    exercises: exercises || [],
    user: userId || null, // null = global template
  });
};

/**
 * Get all templates (global + user)
 */
export const getTemplates = async (userId) => {
  return await WorkoutTemplate.find({
    $or: [{ user: null }, { user: userId }],
  }).sort({ createdAt: -1 });
};

/**
 * Get template by ID
 */
export const getTemplateById = async (templateId) => {
  const template = await WorkoutTemplate.findById(templateId);

  if (!template) {
    throw new Error("Template not found");
  }

  return template;
};

/**
 * Delete template (owner only)
 */
export const deleteTemplate = async (userId, templateId) => {
  const template = await WorkoutTemplate.findOneAndDelete({
    _id: templateId,
    user: userId,
  });

  if (!template) {
    throw new Error("Template not found");
  }

  return { message: "Template deleted successfully" };
};
