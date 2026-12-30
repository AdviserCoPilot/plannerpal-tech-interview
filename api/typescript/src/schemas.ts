import { z } from "zod";

export const registerSchema = z.object({
  classId: z.guid(),
  parentId: z.guid(),
});

export const parentIdQuerySchema = z.object({
  parentId: z.guid(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
