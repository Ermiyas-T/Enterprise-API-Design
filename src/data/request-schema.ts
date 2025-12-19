import { z } from "zod";

/**
 * Reusable base fields for Task
 * - Mirrors original Joi messages and behavior
 */
const taskBaseSchema = {
  project_id: z
    .any()
    .refine((v) => v === null || typeof v === "string", {
      message: "Project ID must be a string",
    })
    .nullable()
    .optional(),

  name: z
    .any()
    .refine((v) => typeof v === "string", {
      message: "Task name must be a string.",
    })
    .refine((v) => v.length >= 1, {
      message: "Task name must be at least 1 character long.",
    })
    .refine((v) => v.length <= 255, {
      message: "Task name must not exceed 255 characters.",
    }),

  description: z
    .any()
    .refine((v) => v === null || typeof v === "string", {
      message: "Description must be a string.",
    })
    .refine((v) => v === null || v.length <= 1000, {
      message: "Description must not exceed 1000 characters.",
    })
    .nullable()
    .optional(),

  due_date: z
    .any()
    .refine((v) => v === null || typeof v === "string", {
      message: "Due date must be a string.",
    })
    .refine((v) => v === null || !isNaN(Date.parse(v)), {
      message: "Due date must be in ISO 8601 format.",
    })
    .refine((v) => v === null || new Date(v) > new Date(), {
      message: "Due date must be in the future.",
    })
    .nullable()
    .optional(),

  completed_on: z
    .any()
    .refine((v) => v === null || typeof v === "string", {
      message: "Completed on date must be a string.",
    })
    .refine((v) => v === null || !isNaN(Date.parse(v)), {
      message: "Completed on date must be in ISO 8601 format.",
    })
    .refine((v) => v === null || new Date(v) <= new Date(), {
      message: "Completed on date must be in the past.",
    })
    .nullable()
    .optional(),
};

/**
 * Create Task Schema
 */
export const createTaskSchema = z.object({
  ...taskBaseSchema,
});

/**
 * Update Task Schema
 * - All fields optional
 * - At least one field must be provided
 */
export const updateTaskSchema = z
  .object({
    ...taskBaseSchema,
    name: taskBaseSchema.name.optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided for update.",
  });

/**
 * Inferred Types (use in controllers/services)
 */
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
