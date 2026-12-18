import { describe, expect, it } from "vitest";
import { weeklyProgressInTimeZone } from "../shared/weekly-progress";

describe("weekly progress calendar buckets", () => {
  it("returns seven consecutive dates ending on today in the selected timezone", () => {
    const now = new Date("2026-12-17T19:00:00.000Z");
    const result = weeklyProgressInTimeZone([], now, "Asia/Kolkata");

    expect(result).toHaveLength(7);
    expect(result[0]?.date).toBe("2026-12-12");
    expect(result[6]?.date).toBe("2026-12-18");
    expect(result.every(day => day.completed === 0)).toBe(true);
  });

  it("buckets completions by the user's local day across the UTC midnight boundary", () => {
    const now = new Date("2026-12-17T19:00:00.000Z");
    const result = weeklyProgressInTimeZone(
      [
        {
          status: "completed",
          completedAt: new Date("2026-12-17T18:35:00.000Z"),
        },
        {
          status: "completed",
          completedAt: new Date("2026-12-17T18:25:00.000Z"),
        },
        { status: "missed", completedAt: new Date("2026-12-17T18:40:00.000Z") },
        { status: "completed", completedAt: null },
      ],
      now,
      "Asia/Kolkata"
    );

    expect(result.find(day => day.date === "2026-12-17")?.completed).toBe(1);
    expect(result.find(day => day.date === "2026-12-18")?.completed).toBe(1);
  });

  it("falls back to UTC for an invalid timezone instead of failing analytics", () => {
    const result = weeklyProgressInTimeZone(
      [
        {
          status: "completed",
          completedAt: new Date("2026-12-17T23:55:00.000Z"),
        },
      ],
      new Date("2026-12-18T00:05:00.000Z"),
      "Not/A_Timezone"
    );

    expect(result.at(-2)).toEqual({ date: "2026-12-17", completed: 1 });
    expect(result.at(-1)).toEqual({ date: "2026-12-18", completed: 0 });
  });
});
