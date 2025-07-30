import { InferInsertModel, InferSelectModel, sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// TODO: making it explicit that if the articles has been published than the
// title is always exist
export const articles = sqliteTable("articles", {
  id: text("id").primaryKey(),
  slug: text("slug").unique(),
  title: text("title").notNull(),
  contentHtml: text("content_html").notNull(),
  coverImageUrl: text("cover_image_url"),
  status: text("status", { enum: ["draft", "published", "archived"] })
    .notNull()
    .default("draft"),
  type: text("type").default("article"),
  createdAt: integer("created_at", { mode: "number" })
    .notNull()
    .default(sql`(cast(strftime('%s', 'now') as int) * 1000)`),
  updatedAt: integer("updated_at", { mode: "number" })
    .notNull()
    .default(sql`(cast(strftime('%s', 'now') as int) * 1000)`),
});

export type Article = InferSelectModel<typeof articles>;
export type NewArticle = InferInsertModel<typeof articles>;
