import { describe, expect, it } from "vitest";
import { assertSafeAnalyticsEvent } from "../src/modules/analytics/event-schema.ts";

describe("analytics events", () => {
  it("accepts a location view without personal data", () => {
    expect(() =>
      assertSafeAnalyticsEvent({
        type: "location-view",
        path: "/places/cedar-lookout",
        occurredAt: "2026-12-21T00:00:00.000Z",
        locationId: "cedar-lookout",
      }),
    ).not.toThrow();
  });

  it("rejects events that include an email field name", () => {
    expect(() =>
      assertSafeAnalyticsEvent({
        type: "location-view",
        path: "/places/cedar-lookout?email=hidden",
        occurredAt: "2026-12-21T00:00:00.000Z",
      }),
    ).toThrow(/personal/);
  });
});
