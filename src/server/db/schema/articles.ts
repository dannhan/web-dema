import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const articles = sqliteTable("articles", {
  id: text("id").primaryKey(), // ULID or UUID string
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary"),
  contentJson: text("content_json").notNull(), // Tiptap JSON as string
  coverImageUrl: text("cover_image_url"),
  status: text("status").notNull().default("draft"), // 'draft', 'published', 'archived'
  type: text("type").default("article"), // 'article', 'news', 'journal', etc.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(cast(strftime('%s', 'now') as int) * 1000)`),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(cast(strftime('%s', 'now') as int) * 1000)`),
});
