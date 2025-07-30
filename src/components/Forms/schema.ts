import { z } from "zod/v4";

export const articleFormSchema = z.object({
  title: z.string().min(0, "Title is required"),
  contentHtml: z.string().min(1, "Content is required"),
  coverImageUrl: z.url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]),
});
