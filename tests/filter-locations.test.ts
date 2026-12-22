import { describe, expect, it } from "vitest";
import type { LocationRecord } from "../src/config/location-schema.ts";
import {
  filterLocations,
  locationPath,
  parseLocationPath,
} from "../src/modules/places/filter-locations.ts";

const locations: LocationRecord[] = [
  {
    id: "cedar-lookout",
    name: "Cedar Lookout",
    category: "attraction",
    description: "Fictional lookout.",
    geometryStatus: "unlocated",
    lastUpdated: "2026-12-21",
    contentStatus: "fictional",
  },
  {
    id: "ranges-bakehouse",
    name: "Ranges Bakehouse",
    category: "food",
    description: "Fictional bakery.",
    geometryStatus: "unlocated",
    lastUpdated: "2026-12-21",
    contentStatus: "fictional",
  },
];

describe("location filters", () => {
  it("filters by search text", () => {
    expect(
      filterLocations(locations, { query: "bake", categories: [] }).map(
        (location) => location.id,
      ),
    ).toEqual(["ranges-bakehouse"]);
  });

  it("supports multi-select category filters", () => {
    expect(
      filterLocations(locations, {
        query: "",
        categories: ["food", "attraction"],
      }),
    ).toHaveLength(2);
    expect(
      filterLocations(locations, { query: "", categories: ["food"] }),
    ).toHaveLength(1);
  });

  it("builds stable deep links", () => {
    expect(locationPath("cedar-lookout")).toBe("/places/cedar-lookout");
    expect(parseLocationPath("/places/cedar-lookout")).toBe("cedar-lookout");
  });
});
