import { z } from "zod";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

import { articles, articleRevisions } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

import { generateSlug } from "@/lib/functions/generateSlug";

import { draftsRouter } from "./articles/drafts";
import { publishedRouter } from "./articles/published";

export const articlesRouter = createTRPCRouter({
  drafts: draftsRouter,

  published: publishedRouter,

  publish: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string(),
        subtitle: z.string().optional(),
        coverImageUrl: z.string().url().optional(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
      });

      if (!article) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Article not found",
        });
      }

      if (!article.draftRevisionId) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Article has no draft revision to publish",
        });
      }

      // 1. Update the draft revision with the new title and subtitle
      await ctx.db
        .update(articleRevisions)
        .set({
          title: input.title,
          subtitle: input.subtitle,
        })
        .where(eq(articleRevisions.id, article.draftRevisionId));

      // 2. Generate a slug
      const slug = generateSlug({ id: input.id, title: input.title });

      // 3. Update the article to published status
      await ctx.db
        .update(articles)
        .set({
          status: "published",
          liveRevisionId: article.draftRevisionId,
          slug: slug,
          coverImageUrl: input.coverImageUrl,
        })
        .where(eq(articles.id, input.id));

      return { success: true, slug };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db.query.articles.findFirst({
        where: eq(articles.slug, input.slug),
        with: {
          liveRevision: true,
        },
      });

      return result;
    }),
});
