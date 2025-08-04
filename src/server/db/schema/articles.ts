import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { nanoid } from "nanoid";
import { articleRevisions } from "./article_revisions";

export const articles = sqliteTable("articles", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  slug: text("slug").unique(),
  coverImageUrl: text("cover_image_url"),
  status: text("status", { enum: ["draft", "published", "archived"] })
    .notNull()
    .default("draft"),
  liveRevisionId: text("live_revision_id"),
  draftRevisionId: text("draft_revision_id"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const articlesRelations = relations(articles, ({ one }) => ({
  liveRevision: one(articleRevisions, {
    fields: [articles.liveRevisionId],
    references: [articleRevisions.id],
  }),
  draftRevision: one(articleRevisions, {
    fields: [articles.draftRevisionId],
    references: [articleRevisions.id],
  }),
}));

export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
