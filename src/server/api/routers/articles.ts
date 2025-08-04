import { TRPCError } from "@trpc/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod/v4";
import { nanoid } from "nanoid";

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
      });

      // If article exists, update it
      if (article) {
        const draftRevisionId = article.draftRevisionId;

        if (draftRevisionId) {
          // If draft revision already exists, just update it.
          await ctx.db
            .update(articleRevisions)
            .set({
              title,
              subtitle: input.subtitle,
              contentHtml: input.contentHtml,
              updatedAt: new Date(),
            })
            .where(eq(articleRevisions.id, draftRevisionId));
        } else {
          // If there's no draft revision, create one with the new content and link it.
          const newDraftRevisionId = nanoid();
          await ctx.db.batch([
            ctx.db.insert(articleRevisions).values({
              id: newDraftRevisionId,
              articleId: article.id,
              title: title,
              subtitle: input.subtitle,
              contentHtml: input.contentHtml,
              name: "Draft",
            }),
            ctx.db
              .update(articles)
              .set({ draftRevisionId: newDraftRevisionId })
              .where(eq(articles.id, article.id)),
          ]);
        }
        return { success: true, id: article.id };
      }

      // If article does not exist, create it
      const newArticleId = input.id;
      const newRevisionId = nanoid();

      await ctx.db.batch([
        ctx.db.insert(articles).values({
          id: newArticleId,
          status: "draft",
          draftRevisionId: newRevisionId,
        }),
        ctx.db.insert(articleRevisions).values({
          id: newRevisionId,
          articleId: newArticleId,
          title,
          subtitle: input.subtitle,
          contentHtml: input.contentHtml,
          name: "Initial Draft",
        }),
      ]);

      return { success: true, id: newArticleId };
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.delete(articles).where(eq(articles.id, input.id));
      return { success: true };
    }),
});
