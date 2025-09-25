CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`shop` text NOT NULL,
	`state` text NOT NULL,
	`is_online` integer DEFAULT false NOT NULL,
	`scope` text,
	`expires` integer,
	`access_token` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `sessions_shop_unique` ON `sessions` (`shop`);--> statement-breakpoint
CREATE INDEX `session_shop_idx` ON `sessions` (`shop`);--> statement-breakpoint
CREATE TABLE `shop` (
	`shop_domain` text PRIMARY KEY NOT NULL,
	`app_id` text,
	`shopify_id` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `shops_shop_domain_idx` ON `shop` (`shop_domain`);