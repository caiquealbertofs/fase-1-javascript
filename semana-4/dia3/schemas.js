const { z } = require("zod");

const currentYear = new Date().getFullYear();

const greetingQuerySchema = z.object({
  name: z.string("name is required").trim().min(1, "name is required"),
});

const bookQuerySchema = z.object({
  title: z.string("title must be a string").optional(),
});

const bookSchema = z.object({
  title: z.string("title is required").trim().min(1, "title is required"),
  year: z
    .number(`year must be an integer between 1000 and ${currentYear}`)
    .int(`year must be an integer between 1000 and ${currentYear}`)
    .min(1000, `year must be an integer between 1000 and ${currentYear}`)
    .max(currentYear, `year must be an integer between 1000 and ${currentYear}`)
    .optional(),
});

module.exports = { bookSchema, bookQuerySchema, greetingQuerySchema };
