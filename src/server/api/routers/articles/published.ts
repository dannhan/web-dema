import { desc, eq } from "drizzle-orm";

import { articles } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const publishedRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    const publishedArticles = await ctx.db.query.articles.findMany({
      where: eq(articles.status, "published"),
      with: {
        liveRevision: {
          columns: { title: true, contentHtml: true, updatedAt: true },
        },
        draftRevision: { columns: { title: true, contentHtml: true } },
      },
      orderBy: [desc(articles.updatedAt)],
    });
    return publishedArticles.map((a) => ({
      ...a,
      title: a.liveRevision?.title ?? "Untitled",
    }));
  }),
});
