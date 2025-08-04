import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod/v4";

import { articles, articleRevisions } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { extractTitleFromHTML } from "@/lib/utils";

const contentSchema = z.object({
  contentHtml: z.string(),
  subtitle: z.string().optional(),
});

export const articlesRouter = createTRPCRouter({
  getArticleDrafts: publicProcedure.query(async ({ ctx }) => {
    const draftArticles = await ctx.db.query.articles.findMany({
      where: eq(articles.status, "draft"),
      with: {
        draftRevision: { columns: { title: true, contentHtml: true } },
      },
      orderBy: [desc(articles.updatedAt)],
    });
    return draftArticles.map((a) => ({
      ...a,
      title: a.draftRevision?.title ?? "Untitled",
    }));
  }),

  getArticleDraftById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const result = await ctx.db.query.articles.findFirst({
        where: (articles, { and, eq }) =>
          and(eq(articles.id, input.id), eq(articles.status, "draft")),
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

  saveDraft: publicProcedure
    .input(
      contentSchema.extend({
        id: z.string(),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const title = extractTitleFromHTML(input.contentHtml);

      const article = await ctx.db.query.articles.findFirst({
        where: eq(articles.id, input.id),
        with: { liveRevision: true },
      });

      // If article exists, update it
      if (article) {
        let draftRevisionId = article.draftRevisionId;
        if (!draftRevisionId) {
          const [newDraftRevision] = await ctx.db
            .insert(articleRevisions)
            .values({
              articleId: article.id,
              title: article.liveRevision?.title ?? title,
              subtitle: article.liveRevision?.subtitle,
              contentHtml:
                article.liveRevision?.contentHtml ?? input.contentHtml,
              name: "Draft",
            })
            .returning();
          draftRevisionId = newDraftRevision.id;
          await ctx.db
            .update(articles)
            .set({ draftRevisionId })
            .where(eq(articles.id, article.id));
        }

        await ctx.db
          .update(articleRevisions)
          .set({
            title,
            subtitle: input.subtitle,
            contentHtml: input.contentHtml,
          })
          .where(eq(articleRevisions.id, draftRevisionId));

        return { success: true, id: article.id };
      }

      // If article does not exist, create it
      const [newArticle] = await ctx.db
        .insert(articles)
        .values({ id: input.id, status: "draft" })
        .returning();
      const [revision] = await ctx.db
        .insert(articleRevisions)
        .values({
          articleId: newArticle.id,
          title,
          subtitle: input.subtitle,
          contentHtml: input.contentHtml,
          name: "Initial Draft",
        })
        .returning();

      await ctx.db
        .update(articles)
        .set({ draftRevisionId: revision.id })
        .where(eq(articles.id, newArticle.id));

      return { success: true, id: newArticle.id };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
