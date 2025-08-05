import { z } from "zod";
import { eq } from "drizzle-orm";

import { articles } from "@/server/db/schema";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { draftsRouter } from "./articles/drafts";

export const articlesRouter = createTRPCRouter({
  drafts: draftsRouter,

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
