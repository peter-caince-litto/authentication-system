import { z } from "zod";

export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(5, "Email must be at least 5 characters")
    .max(50, "Email must be at most 50 characters")
    .email("Invalid email address"),
  password: z
    .string()
    .min(4, "Min. 4 characters")
    .max(20, "Max. 20 characters"),
});
