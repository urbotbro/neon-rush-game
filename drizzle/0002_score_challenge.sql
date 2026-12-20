CREATE TABLE `nr_spins` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`profile` text NOT NULL,
	`turn` integer NOT NULL,
	`rid` text NOT NULL,
	`faces` text NOT NULL,
	`held` integer NOT NULL,
	`kind` text NOT NULL,
	`change` integer NOT NULL,
	`score` integer NOT NULL,
	`best` integer NOT NULL,
	`pairs` integer NOT NULL,
	`triples` integer NOT NULL,
	`specials` integer NOT NULL,
	`stamp` integer NOT NULL,
	FOREIGN KEY (`profile`) REFERENCES `nr_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `nr_spin_turn` ON `nr_spins` (`profile`,`turn`);--> statement-breakpoint
CREATE UNIQUE INDEX `nr_spin_request` ON `nr_spins` (`profile`,`rid`);--> statement-breakpoint
CREATE INDEX `nr_spin_date` ON `nr_spins` (`stamp`,`profile`);