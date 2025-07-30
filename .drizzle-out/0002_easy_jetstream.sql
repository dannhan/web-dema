PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_articles` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text,
	`title` text NOT NULL,
	`content_html` text NOT NULL,
	`cover_image_url` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`type` text DEFAULT 'article',
	`created_at` integer DEFAULT (cast(strftime('%s', 'now') as int) * 1000) NOT NULL,
	`updated_at` integer DEFAULT (cast(strftime('%s', 'now') as int) * 1000) NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_articles`("id", "slug", "title", "content_html", "cover_image_url", "status", "type", "created_at", "updated_at") SELECT "id", "slug", "title", "content_html", "cover_image_url", "status", "type", "created_at", "updated_at" FROM `articles`;--> statement-breakpoint
DROP TABLE `articles`;--> statement-breakpoint
ALTER TABLE `__new_articles` RENAME TO `articles`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `articles_slug_unique` ON `articles` (`slug`);