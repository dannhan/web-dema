import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { ulid } from "ulid";
import { z } from "zod/v4";

import { articles } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { extractTitleFromHTML } from "@/lib/utils";
import { generateSlug } from "@/lib/functions/generateSlug";

const articleBaseInputSchema = z.object({
  contentHtml: z.string().min(0),
  coverImageUrl: z.url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  type: z.string().default("article"),
});

// TODO:
// add auth + role checks validation
export const articlesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.select().from(articles).all();
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db
        .select()
        .from(articles)
        .where(eq(articles.id, input.id))
        .limit(1)
        .then((res) => res[0]);

      if (!result) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Article not found",
        });
      }

      return result;
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db
        .select()
        .from(articles)
        .where(eq(articles.slug, input.slug))
        .limit(1)
        .then((res) => res[0]);

      if (!result) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Article not found",
        });
      }

      return result;
    }),

  create: publicProcedure
    .input(articleBaseInputSchema)
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input.contentHtml);

      const id = ulid();
      const slug = generateSlug({ id, title });

      await ctx.db.insert(articles).values({
        ...input,
        id,
        slug,
        title,
      });

      return { success: true, slug };
    }),

  update: publicProcedure
    .input(
      articleBaseInputSchema.extend({
        id: z.string(),
        slug: z.string().nullable(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input?.contentHtml);

      const { id, ...data } = input;
      const slug = data.slug === null ? generateSlug({ id, title }) : data.slug;

      const result = await ctx.db
        .update(articles)
        .set({ ...data, slug, title })
        .where(eq(articles.id, id))
        .returning();

      if (result.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Article not found",
        });
      }

      return { success: true };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const result = await ctx.db
        .delete(articles)
        .where(eq(articles.id, input.id))
        .returning();

      if (result.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Article not found",
        });
      }

      return { success: true };
    }),
});
