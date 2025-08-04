import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { nanoid } from "nanoid";
import { articles } from "./articles";

export const articleRevisions = sqliteTable("article_revisions", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => nanoid()),
  articleId: text("article_id")
    .notNull()
    .references(() => articles.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  contentHtml: text("content_html").notNull(),
  name: text("name"), // e.g., "Published Changes", "Initial Draft"
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const articleRevisionsRelations = relations(
  articleRevisions,
  ({ one }) => ({
    article: one(articles, {
      fields: [articleRevisions.articleId],
      references: [articles.id],
    }),
  }),
);

export type ArticleRevision = typeof articleRevisions.$inferSelect;
export type NewArticleRevision = typeof articleRevisions.$inferInsert;
