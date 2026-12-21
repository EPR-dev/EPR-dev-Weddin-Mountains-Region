import { describe, expect, it } from "vitest";
import { eventCollectionSchema } from "../src/config/event-schema.ts";

const validEvents = {
  contentStatus: "fictional",
  timeZone: "Australia/Sydney",
  events: [
    {
      id: "opening-tasting",
      name: "Opening tasting",
      description: "Fictional session.",
      start: "2026-03-14T10:00:00+11:00",
      end: "2026-03-14T12:00:00+11:00",
      status: "scheduled",
      attendance: "free",
      contentStatus: "fictional",
    },
  ],
};

describe("event schema", () => {
  it("accepts a fictional event with an offset datetime", () => {
    expect(eventCollectionSchema.safeParse(validEvents).success).toBe(true);
  });

  it("rejects a ticketed event without an external ticket URL", () => {
    const invalid = structuredClone(validEvents);
    Object.assign(invalid.events[0] ?? {}, { attendance: "ticketed" });
    expect(eventCollectionSchema.safeParse(invalid).success).toBe(false);
  });

  it("rejects an event that ends before it starts", () => {
    const invalid = structuredClone(validEvents);
    Object.assign(invalid.events[0] ?? {}, {
      start: "2026-03-14T12:00:00+11:00",
      end: "2026-03-14T10:00:00+11:00",
    });
    expect(eventCollectionSchema.safeParse(invalid).success).toBe(false);
  });
});
