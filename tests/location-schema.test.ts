import { describe, expect, it } from "vitest";
import { locationCollectionSchema } from "../src/config/location-schema.ts";

const validUnlocated = {
  contentStatus: "fictional",
  locations: [
    {
      id: "lantern-street-hall",
      name: "Lantern Street Hall",
      category: "heritage",
      description: "Fictional hall.",
      geometryStatus: "unlocated",
      lastUpdated: "2026-12-21",
      contentStatus: "fictional",
    },
  ],
};

describe("location schema", () => {
  it("accepts an unlocated fictional location", () => {
    expect(locationCollectionSchema.safeParse(validUnlocated).success).toBe(true);
  });

  it("rejects invented coordinates on an unlocated location", () => {
    const invalid = structuredClone(validUnlocated);
    Object.assign(invalid.locations[0] ?? {}, {
      coordinates: { longitude: 151.2, latitude: -33.8 },
    });
    const result = locationCollectionSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("rejects a verified location without coordinates", () => {
    const invalid = structuredClone(validUnlocated);
    Object.assign(invalid.locations[0] ?? {}, { geometryStatus: "verified" });
    const result = locationCollectionSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it("rejects duplicate location identifiers", () => {
    const invalid = structuredClone(validUnlocated);
    invalid.locations.push({ ...invalid.locations[0]! });
    const result = locationCollectionSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });
});
