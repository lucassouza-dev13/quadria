import { z } from "zod";

export const storyFiltersSchema = z.object({
  search: z.string().trim().min(1).max(100).optional(),

  category: z.string().trim().min(1).max(100).optional(),

  status: z.enum(["ongoing", "completed"]).optional(),

  sort: z.enum([ "recent", "oldest",  "title","title-desc",]).default("recent"),

  page: z.coerce.number().int().min(1).max(2147483647).default(1),

  limit: z.coerce.number().int().min(1).max(50).default(12),
});