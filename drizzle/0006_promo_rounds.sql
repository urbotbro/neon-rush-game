ALTER TABLE `nr_spins` ADD `promo_turn` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `nr_spins` ADD `promo_order` text;--> statement-breakpoint
ALTER TABLE `nr_spins` ADD `reward` text;--> statement-breakpoint
ALTER TABLE `nr_spins` ADD `factor` integer DEFAULT 0 NOT NULL;