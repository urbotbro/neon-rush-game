CREATE TABLE `nr_history` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`profile` text NOT NULL,
	`action` text NOT NULL,
	`stamp` integer NOT NULL,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `nr_history_idx` ON `nr_history` (`profile`,`seq`);--> statement-breakpoint
CREATE TABLE `nr_limits` (
	`subject` text PRIMARY KEY NOT NULL,
	`since` integer NOT NULL,
	`attempts` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `nr_presence` (
	`marker` text PRIMARY KEY NOT NULL,
	`profile` text NOT NULL,
	`seen` integer NOT NULL,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `nr_online_idx` ON `nr_presence` (`profile`,`seen`);--> statement-breakpoint
CREATE INDEX `nr_expired_idx` ON `nr_presence` (`seen`);--> statement-breakpoint
CREATE TABLE `nr_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`member` text NOT NULL,
	`alias` text NOT NULL,
	`verifier` text NOT NULL,
	`recovery` text NOT NULL,
	`otp_seed` text,
	`otp_on` integer DEFAULT 0 NOT NULL,
	`otp_step` integer DEFAULT 0 NOT NULL,
	`created` integer NOT NULL,
	`last_login` integer NOT NULL,
	`blocked` integer DEFAULT 0 NOT NULL,
	`revision` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nr_profiles_alias_unique` ON `nr_profiles` (`alias`);--> statement-breakpoint
CREATE INDEX `nr_created_idx` ON `nr_profiles` (`created`);