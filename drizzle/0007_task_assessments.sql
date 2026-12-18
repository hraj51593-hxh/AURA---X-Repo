ALTER TABLE `aura_assessments`
  ADD COLUMN `taskId` int;
--> statement-breakpoint
CREATE UNIQUE INDEX `aura_assessments_task_uq`
  ON `aura_assessments` (`taskId`);
