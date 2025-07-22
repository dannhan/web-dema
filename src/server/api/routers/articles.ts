import { eq } from "drizzle-orm";
import { z } from "zod/v4";

import { articles } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const articleBaseSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().optional(),
  contentJson: z.string().min(1),
  coverImageUrl: z.url().optional(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  type: z.string().default("article"),
});

const createArticleSchema = articleBaseSchema.extend({
  id: z.string(),
});

const updateArticleSchema = articleBaseSchema.partial().extend({
  id: z.string(),
});

export const articlesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.select().from(articles).all();
  }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db
        .select()
        .from(articles)
        .where(eq(articles.slug, input.slug))
        .limit(1);
      return result[0] ?? null;
    }),

  create: publicProcedure
    .input(createArticleSchema)
    .mutation(async ({ input, ctx }) => {
      await ctx.db.insert(articles).values(input);
      return { success: true };
    }),

  update: publicProcedure
    .input(updateArticleSchema)
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      await ctx.db.update(articles).set(data).where(eq(articles.id, id));
      return { success: true };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
