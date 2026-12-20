ALTER TABLE `nr_presence` ADD `issued` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `nr_presence` ADD `pending_seed` text;--> statement-breakpoint
ALTER TABLE `nr_presence` ADD `pending_until` integer;--> statement-breakpoint
ALTER TABLE `nr_profiles` ADD `otp_login` integer DEFAULT 0 NOT NULL;