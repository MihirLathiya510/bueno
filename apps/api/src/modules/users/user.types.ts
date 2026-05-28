import type { z } from "zod";
import type {
  createUserSchema,
  updateUserSchema,
  userResponseSchema,
} from "./user.schema.ts";

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
