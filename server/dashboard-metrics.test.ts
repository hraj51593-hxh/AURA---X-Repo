import { describe, expect, it } from "vitest";
import { summarizeTodayDashboardTime } from "../shared/dashboard-metrics";

const today = new Date(2026, 11, 17, 12, 0, 0);
const dueToday = new Date(2026, 11, 17, 9, 0, 0);

describe("today dashboard time metrics", () => {
  it("keeps task estimates separate from time reported as spent", () => {
    const summary = summarizeTodayDashboardTime(
      [
        {
          goalStatus: "active",
          dueAt: dueToday,
          estimatedMinutes: 275,
          progress: null,
        },
        {
          goalStatus: "paused",
          dueAt: dueToday,
          estimatedMinutes: 90,
          progress: null,
        },
      ],
      today
    );

    expect(summary).toEqual({
      reportedMinutes: 0,
      plannedMinutes: 275,
      scheduledTaskCount: 1,
    });
  });

  it("counts only self-reported minutes on tasks completed today", () => {
    const yesterday = new Date(2026, 11, 16, 12, 0, 0);
    const summary = summarizeTodayDashboardTime(
      [
        {
          goalStatus: "active",
          dueAt: dueToday,
          estimatedMinutes: 30,
          progress: {
            status: "completed",
            actualMinutes: 42,
            completedAt: today,
          },
        },
        {
          goalStatus: "active",
          dueAt: dueToday,
          estimatedMinutes: 25,
          progress: {
            status: "completed",
            actualMinutes: 80,
            completedAt: yesterday,
          },
        },
        {
          goalStatus: "active",
          dueAt: dueToday,
          estimatedMinutes: 50,
          progress: {
            status: "todo",
            actualMinutes: 50,
            completedAt: null,
          },
        },
      ],
      today
    );

    expect(summary).toEqual({
      reportedMinutes: 42,
      plannedMinutes: 50,
      scheduledTaskCount: 1,
    });
  });

  it("ignores invalid dates and clamps malformed minute values to zero", () => {
    const summary = summarizeTodayDashboardTime(
      [
        {
          goalStatus: "active",
          dueAt: "not-a-date",
          estimatedMinutes: 60,
          progress: {
            status: "completed",
            actualMinutes: 20,
            completedAt: "not-a-date",
          },
        },
        {
          goalStatus: "active",
          dueAt: dueToday,
          estimatedMinutes: Number.NaN,
          progress: {
            status: "completed",
            actualMinutes: -5,
            completedAt: today,
          },
        },
      ],
      today
    );

    expect(summary).toEqual({
      reportedMinutes: 0,
      plannedMinutes: 0,
      scheduledTaskCount: 0,
    });
  });
});
