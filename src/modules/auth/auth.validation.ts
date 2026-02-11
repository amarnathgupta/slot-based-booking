import z from "zod";

export const RegisterInputSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  role: z.enum(["SERVICE_PROVIDER", "USER"]).default("USER"),
});

export const loginInputSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});
