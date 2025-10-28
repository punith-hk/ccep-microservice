import Joi from "joi";

export const createGoalSchema = Joi.object({
  title: Joi.string().min(2).required(),
  targetValue: Joi.number().min(0).required(),
  unit: Joi.string().min(1).required(),
  dueDate: Joi.date().optional()
});

// Update schema: all fields optional but require at least one field to be present
export const updateGoalSchema = Joi.object({
  title: Joi.string().min(2).optional(),
  targetValue: Joi.number().min(0).optional(),
  unit: Joi.string().min(1).optional(),
  dueDate: Joi.date().optional()
}).min(1);
