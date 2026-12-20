CREATE TABLE `nr_cards` (
	`profile` text PRIMARY KEY NOT NULL,
	`name` text DEFAULT '' NOT NULL,
	`avatar` integer DEFAULT 0 NOT NULL,
	`invite` text NOT NULL,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nr_cards_invite_unique` ON `nr_cards` (`invite`);--> statement-breakpoint
CREATE TABLE `nr_dailies` (
	`profile` text NOT NULL,
	`day` integer NOT NULL,
	`points` integer NOT NULL,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nr_daily_once` ON `nr_dailies` (`profile`,`day`);--> statement-breakpoint
CREATE TABLE `nr_helpdesk` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`profile` text NOT NULL,
	`request` text NOT NULL,
	`topic` text NOT NULL,
	`message` text NOT NULL,
	`stamp` integer NOT NULL,
	`reply` text,
	`answered` integer,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nr_helpdesk_once` ON `nr_helpdesk` (`profile`,`request`);--> statement-breakpoint
CREATE INDEX `nr_helpdesk_player` ON `nr_helpdesk` (`profile`,`seq`);--> statement-breakpoint
CREATE INDEX `nr_helpdesk_queue` ON `nr_helpdesk` (`answered`,`seq`);--> statement-breakpoint
CREATE TABLE `nr_referrals` (
	`invited` text PRIMARY KEY NOT NULL,
	`inviter` text NOT NULL,
	`points` integer NOT NULL,
	`stamp` integer NOT NULL,
	FOREIGN KEY (`invited`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`inviter`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `nr_sent_idx` ON `nr_referrals` (`inviter`);