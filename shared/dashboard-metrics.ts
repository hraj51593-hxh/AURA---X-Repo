export type DashboardTimestamp = Date | string | null | undefined;

export type DashboardMetricTask = {
  goalStatus: string;
  dueAt: DashboardTimestamp;
  estimatedMinutes: number;
  progress?: {
    status?: string | null;
    actualMinutes?: number | null;
    completedAt?: DashboardTimestamp;
  } | null;
};

export type TodayDashboardTime = {
  reportedMinutes: number;
  plannedMinutes: number;
  scheduledTaskCount: number;
};

function localDateKey(value: DashboardTimestamp): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function safeMinutes(value: number | null | undefined): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.floor(value))
    : 0;
}

/**
 * Returns user-reported minutes from tasks completed today separately from the
 * remaining estimate for tasks scheduled today on active goals. Neither value
 * is an automatically measured focus timer.
 */
export function summarizeTodayDashboardTime(
  tasks: readonly DashboardMetricTask[],
  now: Date = new Date()
): TodayDashboardTime {
  const today = localDateKey(now);
  if (!today)
    return { reportedMinutes: 0, plannedMinutes: 0, scheduledTaskCount: 0 };

  let reportedMinutes = 0;
  let plannedMinutes = 0;
  let scheduledTaskCount = 0;

  for (const task of tasks) {
    const progress = task.progress;
    if (
      progress?.status === "completed" &&
      localDateKey(progress.completedAt) === today
    ) {
      reportedMinutes += safeMinutes(progress.actualMinutes);
    }

    if (
      task.goalStatus === "active" &&
      localDateKey(task.dueAt) === today &&
      progress?.status !== "completed"
    ) {
      plannedMinutes += safeMinutes(task.estimatedMinutes);
      scheduledTaskCount += 1;
    }
  }

  return { reportedMinutes, plannedMinutes, scheduledTaskCount };
}
