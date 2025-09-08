import { z } from "zod";

const postSchema = z.object({
  semester: z
    .string({ required_error: "program name is required" })
    .trim()
    .min(3, { message: "username must be least 3 characters" })
    .max(15, { message: "username must be max 256 characters" }),
});

const patchSchema = z.object({
  semester: z
    .string({ required_error: "program name is required" })
    .optional(),
});

export { postSchema, patchSchema };