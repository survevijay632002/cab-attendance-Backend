import { email, string, z } from "zod";

export const createUserValidation = z.object({
  username: z.string().min(5, "min 10 charatecter reqiure").max(50),
  email: z.string(),
  password: z.string(),
  roleid: z.string().optional(),
});

export const loginValidation = z.object({
  email: z.string().email(),
  password: z.string(),
});
