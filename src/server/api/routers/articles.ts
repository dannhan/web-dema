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
        liveRevision: {
          columns: {
            title: true,
          },
        },
      },
    });

    return allArticles.map((article) => ({
      ...article,
      title: article.liveRevision?.title ?? "Untitled", // Provide a fallback title
    }));
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
        with: {
          liveRevision: true,
          draftRevision: true,
        },
      });

      if (!article) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      // Return the draft content if it exists, otherwise the live content
      const revision = article.draftRevision ?? article.liveRevision;

      return {
        ...article,
        title: revision?.title,
        contentHtml: revision?.contentHtml,
      };
    }),

  create: publicProcedure
    .input(contentSchema)
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input.contentHtml);

      // Perform operations sequentially instead of in a transaction
      const [article] = await ctx.db
        .insert(articles)
        .values({ status: "draft" })
        .returning();
      if (!article) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create article.",
        });
      }

      const [revision] = await ctx.db
        .insert(articleRevisions)
        .values({
          articleId: article.id,
          title,
          contentHtml: input.contentHtml,
        })
        .returning();
      if (!revision) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create initial revision.",
        });
      }

      // Point both live and draft revisions to the new content
      await ctx.db
        .update(articles)
        .set({
          liveRevisionId: revision.id,
          draftRevisionId: revision.id,
        })
        .where(eq(articles.id, article.id));

      return { success: true, id: article.id };
    }),

  update: publicProcedure
    .input(contentSchema.extend({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const { id, ...data } = input;
      const title = extractTitleFromHTML(data.contentHtml);

      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, id),
      });
      if (!article) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      // Create a new revision for the draft content
      const [newRevision] = await ctx.db
        .insert(articleRevisions)
        .values({
          articleId: article.id,
          title,
          contentHtml: data.contentHtml,
        })
        .returning();

      // Update the article to point to the new draft revision
      await ctx.db
        .update(articles)
        .set({
          draftRevisionId: newRevision.id,
        })
        .where(eq(articles.id, article.id));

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

      const { title } = article.draftRevision;
      if (!title || title.trim() === "") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "A title is required to publish.",
        });
      }

      // Generate slug on first publish, then keep it stable
      const slug = article.slug ?? generateSlug({ id: article.id, title });

      // Make the draft revision the new live revision
      await ctx.db
        .update(articles)
        .set({
          status: "published",
          liveRevisionId: article.draftRevisionId,
          draftRevisionId: null, // Clear the draft pointer
          slug,
        })
        .where(eq(articles.id, input.id));

      return { success: true, slug };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      // The 'onDelete: cascade' in the schema will handle deleting all associated revisions
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
