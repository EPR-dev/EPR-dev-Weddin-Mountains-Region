import { describe, expect, it } from "vitest";
import type { LocationRecord } from "../src/config/location-schema.ts";
import { filterLocations } from "../src/modules/places/filter-locations.ts";

const locations: LocationRecord[] = [
  {
    id: "cedar-lookout",
    name: "Cedar Lookout",
    category: "attraction",
    description: "Fictional lookout.",
    geometryStatus: "unlocated",
    lastUpdated: "2026-12-21",
    contentStatus: "fictional",
    accessibility: { wheelchairAccess: "unknown" },
  },
  {
    id: "ranges-bakehouse",
    name: "Ranges Bakehouse",
    category: "food",
    description: "Fictional bakery.",
    geometryStatus: "unlocated",
    lastUpdated: "2026-12-21",
    contentStatus: "fictional",
    accessibility: { wheelchairAccess: "yes" },
  },
];

describe("accessibility filters", () => {
  it("does not treat unknown access as accessible", () => {
    expect(
      filterLocations(locations, {
        query: "",
        categories: [],
        access: ["wheelchairAccess"],
      }).map((location) => location.id),
    ).toEqual(["ranges-bakehouse"]);
  });
});
