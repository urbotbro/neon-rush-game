ALTER TABLE `nr_spins` ADD `principal` integer;--> statement-breakpoint
ALTER TABLE `nr_spins` ADD `jackpot` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `nr_spins` ADD `match_bonus` integer DEFAULT 0 NOT NULL;