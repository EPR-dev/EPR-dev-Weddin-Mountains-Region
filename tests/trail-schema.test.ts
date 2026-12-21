import { describe, expect, it } from "vitest";
import { trailCollectionSchema } from "../src/config/trail-schema.ts";

const validTrail = {
  contentStatus: "fictional",
  trails: [
    {
      id: "lantern-street-walk",
      name: "Lantern Street Walk",
      description: "Fictional walk with no geometry.",
      travelMode: "walking",
      geometryStatus: "unlocated",
      stopOrder: "ordered",
      stops: [
        { locationId: "lantern-street-hall", sequence: 1 },
        { locationId: "harbourwick-clock", sequence: 2 },
      ],
      contentStatus: "fictional",
    },
  ],
};

describe("trail schema", () => {
  it("accepts an unlocated trail without geometry", () => {
    expect(trailCollectionSchema.safeParse(validTrail).success).toBe(true);
  });

  it("rejects geometry on an unlocated trail", () => {
    const invalid = structuredClone(validTrail);
    Object.assign(invalid.trails[0] ?? {}, {
      geometry: {
        type: "LineString",
        coordinates: [
          [151.2, -33.8],
          [151.3, -33.9],
        ],
      },
    });
    expect(trailCollectionSchema.safeParse(invalid).success).toBe(false);
  });

  it("rejects a verified trail without curated geometry", () => {
    const invalid = structuredClone(validTrail);
    Object.assign(invalid.trails[0] ?? {}, { geometryStatus: "verified" });
    expect(trailCollectionSchema.safeParse(invalid).success).toBe(false);
  });
});
