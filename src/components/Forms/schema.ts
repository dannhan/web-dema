import { z } from "zod/v4";

export const articleFormSchema = z.object({
  contentHtml: z.string().min(1, "Content cannot be empty"),
});
