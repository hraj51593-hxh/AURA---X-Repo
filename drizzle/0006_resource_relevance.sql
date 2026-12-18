ALTER TABLE `aura_learning_resources`
  ADD COLUMN `relevanceStatus` enum('needs_review','topic_matched') NOT NULL DEFAULT 'needs_review';
--> statement-breakpoint
ALTER TABLE `aura_learning_resources`
  ADD COLUMN `relevanceReason` varchar(320);
--> statement-breakpoint
CREATE INDEX `aura_resources_relevance_idx`
  ON `aura_learning_resources` (`goalId`,`relevanceStatus`);
