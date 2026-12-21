import { describe, expect, it } from "vitest";
import {
  eventDayKey,
  formatEventTime,
} from "../src/modules/events/format-event-time.ts";

describe("event time zones", () => {
  it("formats a daylight-saving instant in Australia/Sydney", () => {
    const formatted = formatEventTime(
      "2026-12-21T10:00:00+11:00",
      "Australia/Sydney",
    );
    expect(formatted).toMatch(/10:00/);
    expect(eventDayKey("2026-12-21T10:00:00+11:00", "Australia/Sydney")).toBe(
      "2026-12-21",
    );
  });

  it("formats a standard-time instant in Australia/Sydney", () => {
    const formatted = formatEventTime(
      "2026-07-15T18:00:00+10:00",
      "Australia/Sydney",
    );
    expect(formatted).toMatch(/6:00/);
    expect(eventDayKey("2026-07-15T18:00:00+10:00", "Australia/Sydney")).toBe(
      "2026-07-15",
    );
  });

  it("keeps a March daylight-saving instant on the Sydney calendar day", () => {
    expect(eventDayKey("2026-03-14T10:00:00+11:00", "Australia/Sydney")).toBe(
      "2026-03-14",
    );
    expect(
      formatEventTime("2026-03-14T10:00:00+11:00", "Australia/Sydney"),
    ).toMatch(/10:00/);
  });
});
