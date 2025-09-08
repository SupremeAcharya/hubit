import { z } from "zod";

const postSchema = z.object({
  firstName: z
    .string({ required_error: "first name is required" })
    .trim()
    .min(3, { message: "must be at least 3 characters" })
    .max(15, { message: "must be max 15 characters" }),
  lastName: z
    .string({ required_error: "last name is required" })
    .trim()
    .min(3, { message: "must be at least 3 characters" })
    .max(15, { message: "must be max 15 characters" }),
  gender: z
    .string({ required_error: "gender is required" })
    .trim()
    .min(3, { message: "must be at least 3 characters" })
    .max(5, { message: "must be max 5 characters" }),
  program: z.string({ required_error: "program name is required" }).trim(),
  semester: z.string({ required_error: "semester is required" }).trim(),
  email: z.email({ required_error: "email is required" }).trim(),
  password: z
    .string({ required_error: "password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
  image: z.string().optional(),
});

const patchSchema = postSchema.partial(); // Instead of repeating, make all fields optional
export { postSchema, patchSchema };

// import { z } from "zod";

// const postSchema = z.object({
//   firstName: z
//     .string({ required_error: "first name is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(15, { message: " must be max 256 characters" }),
//   lastName: z
//     .string({ required_error: "last name is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(15, { message: " must be max 256 characters" }),
//   gender: z
//     .string({ required_error: "gender is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(5, { message: " must be max 256 characters" }),
//     programName: z
//     .string({ required_error: "program name is required" })
//     .trim(),
//     semester: z
//     .string({ required_error: "program name is required" })
//     .trim(),
//     email: z
//     .string({ required_error: "email is required" })
//     .trim(),
//     password: z
//     .string({ required_error: "password is required" })
//     .trim(),
//     image: z
//     .string({ required_error: "image is required" })
//     .trim(),
// });

// const patchSchema = z.object({
//   firstName: z
//     .string({ required_error: "first name is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(15, { message: " must be max 256 characters" })
//     .optional(),
//   lastName: z
//     .string({ required_error: "last name is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(15, { message: " must be max 256 characters" })
//     .optional(),
//   gender: z
//     .string({ required_error: "gender is required" })
//     .trim()
//     .min(3, { message: " must be least 3 characters" })
//     .max(5, { message: " must be max 256 characters" })
//     .optional(),
//     programName: z
//     .string({ required_error: "program name is required" })
//     .trim()
//     .optional(),
//     semester: z
//     .string({ required_error: "semester name is required" })
//     .trim()
//     .optional(),
//     email: z
//     .string({ required_error: "email is required" })
//     .trim()
//     .optional(),
//     password: z
//     .string({ required_error: "password is required" })
//     .trim()
//     .optional(),
//     image: z
//     .string({ required_error: "image is required" })
//     .trim()
//     .optional(),
// });

// export { postSchema, patchSchema };
