const { z } = require("zod");

const titleMessage = "title is required";
const priorityMessage = "priority must be low, medium or high";

const taskSchema = z.object({
  title: z
    .string(titleMessage)
    .trim()
    .min(1, titleMessage)
    .max(100, "title must have at most 100 characters"),
  done: z.boolean("done must be a boolean").default(false),
  priority: z
    .enum(["low", "medium", "high"], priorityMessage)
    .default("medium"),
  dueDate: z
    .string("dueDate must be in YYYY-MM-DD format")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "dueDate must be in YYYY-MM-DD format")
    .optional(),
});

const taskQuerySchema = z.object({
  done: z.enum(["true", "false"], "done must be true or false").optional(),
  priority: z.enum(["low", "medium", "high"], priorityMessage).optional(),
});

module.exports = { taskSchema, taskQuerySchema };
