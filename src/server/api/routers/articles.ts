import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";

import { articles, articleRevisions } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { extractTitleFromHTML } from "@/lib/utils";
import { generateSlug } from "@/lib/functions/generateSlug";

const contentSchema = z.object({
  contentHtml: z.string(),
});

export const articlesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const allArticles = await ctx.db.query.articles.findMany({
      with: {
        liveRevision: { columns: { title: true } },
      },
    });
    return allArticles.map((a) => ({
      ...a,
      title: a.liveRevision?.title ?? "",
    }));
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      let article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
        with: { liveRevision: true, draftRevision: true },
      });

      if (!article || !article.liveRevision) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      // If there are no draft changes, create a new draft revision (scratchpad)
      if (!article.draftRevision) {
        const [newDraftRevision] = await ctx.db
          .insert(articleRevisions)
          .values({
            articleId: article.id,
            title: article.liveRevision.title,
            contentHtml: article.liveRevision.contentHtml,
          })
          .returning();

        await ctx.db
          .update(articles)
          .set({ draftRevisionId: newDraftRevision.id })
          .where(eq(articles.id, article.id));
        article = { ...article, draftRevision: newDraftRevision };
      }

      return {
        ...article,
        title: article.draftRevision?.title,
        contentHtml: article.draftRevision?.contentHtml,
      };
    }),

  create: publicProcedure
    .input(contentSchema)
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input.contentHtml);
      const [article] = await ctx.db
        .insert(articles)
        .values({ status: "draft" })
        .returning();
      const [revision] = await ctx.db
        .insert(articleRevisions)
        .values({
          articleId: article.id,
          title,
          contentHtml: input.contentHtml,
          name: "Initial Draft", // Named revision
        })
        .returning();

      await ctx.db
        .update(articles)
        .set({ liveRevisionId: revision.id, draftRevisionId: revision.id })
        .where(eq(articles.id, article.id));

      // Return the newly created article in the same shape as getById
      return {
        ...article,
        status: "draft" as const,
        liveRevisionId: revision.id,
        draftRevisionId: revision.id,
        title: revision.title,
        contentHtml: revision.contentHtml,
      };
    }),

  update: publicProcedure
    .input(contentSchema.extend({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
      });
      if (!article || !article.draftRevisionId) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No active draft to update.",
        });
      }

      // Update the existing draft revision (scratchpad)
      await ctx.db
        .update(articleRevisions)
        .set({
          title: extractTitleFromHTML(input.contentHtml),
          contentHtml: input.contentHtml,
        })
        .where(eq(articleRevisions.id, article.draftRevisionId));

      return { success: true };
    }),

  publish: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
        with: { draftRevision: true },
      });

      if (!article || !article.draftRevision) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No draft to publish.",
        });
      }

      const { title, contentHtml } = article.draftRevision;
      if (!title || title.trim() === "") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "A title is required to publish.",
        });
      }

      // Create a new, named revision for the publish event
      const [publishedRevision] = await ctx.db
        .insert(articleRevisions)
        .values({
          articleId: article.id,
          title,
          contentHtml,
          name: "Published Changes",
        })
        .returning();

      const slug = article.slug ?? generateSlug({ id: article.id, title });

      // Point liveRevision to the new named revision and clear the draft
      await ctx.db
        .update(articles)
        .set({
          status: "published",
          liveRevisionId: publishedRevision.id,
          draftRevisionId: null,
          slug,
        })
        .where(eq(articles.id, input.id));

      return { success: true, slug };
    }),

  getRevisions: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      return ctx.db.query.articleRevisions.findMany({
        where: eq(articleRevisions.articleId, input.id),
        orderBy: (revisions, { desc }) => [desc(revisions.createdAt)],
      });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
