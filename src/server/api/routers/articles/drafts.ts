import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod/v4";
import { nanoid } from "nanoid";

import { articles, articleRevisions } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { extractTitleFromHTML } from "@/lib/utils";

export const draftsRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const draftArticles = await ctx.db.query.articles.findMany({
      where: eq(articles.status, "draft"),
      with: {
        draftRevision: {
          columns: { title: true, contentHtml: true, updatedAt: true },
        },
      },
      orderBy: [desc(articles.updatedAt)],
    });
    return draftArticles.map((a) => ({
      ...a,
      title: a.draftRevision?.title ?? "Untitled",
    }));
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db.query.articles.findFirst({
        where: (articles, { and, eq }) =>
          and(
            eq(articles.status, "draft"),
            eq(articles.draftRevisionId, input.id),
          ),
        with: {
          draftRevision: { columns: { title: true, contentHtml: true } },
        },
        orderBy: [desc(articles.updatedAt)],
      });

      if (!result) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `Project with ID ${input.id} not found.`,
        });
      }

      return { ...result, title: result.draftRevision?.title ?? "Untitled" };
    }),

  save: publicProcedure
    .input(z.object({ id: z.string(), contentHtml: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input.contentHtml);
      const { id: sessionId, contentHtml } = input;

      const [result] = await ctx.db
        .update(articleRevisions)
        .set({
          title: title,
          contentHtml: contentHtml,
          name: "Autosave",
          updatedAt: new Date(),
        })
        .where(eq(articleRevisions.id, sessionId))
        .returning();

      // If no result, doing create operation
      if (!result) {
        const newArticleId = nanoid();
        await ctx.db.insert(articles).values({
          id: newArticleId,
          status: "draft",
          draftRevisionId: sessionId,
        });
        await ctx.db.insert(articleRevisions).values({
          id: sessionId,
          articleId: newArticleId,
          title: title,
          contentHtml: contentHtml,
          name: "First Draft",
        });

        return { success: true, id: newArticleId };
      }

      return { success: true, id: result.articleId };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
