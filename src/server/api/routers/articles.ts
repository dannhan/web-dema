import { createTRPCRouter } from "@/server/api/trpc";
import { draftsRouter } from "./articles/drafts";

export const articlesRouter = createTRPCRouter({
  drafts: draftsRouter,
});
