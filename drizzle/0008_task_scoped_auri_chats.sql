ALTER TABLE `aura_coach_messages`
  ADD COLUMN `taskId` int NULL AFTER `goalId`;
--> statement-breakpoint

ALTER TABLE `aura_coach_messages`
  ADD CONSTRAINT `aura_coach_messages_taskId_aura_tasks_id_fk`
  FOREIGN KEY (`taskId`) REFERENCES `aura_tasks`(`id`)
  ON DELETE CASCADE ON UPDATE NO ACTION;
--> statement-breakpoint

CREATE INDEX `aura_coach_task_idx`
  ON `aura_coach_messages` (`userId`, `goalId`, `taskId`, `createdAt`);
