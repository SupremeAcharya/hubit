import { email, z } from "zod";

const authSchema = z.object({
  email: z
    .email({ message: "Invalid email format" }),
  password: z
    .string()
});


export { authSchema};
