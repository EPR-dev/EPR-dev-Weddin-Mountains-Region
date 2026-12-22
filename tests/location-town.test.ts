import { describe, expect, it } from "vitest";
import type { LocationRecord } from "../src/config/location-schema.ts";
import { locationTown } from "../src/modules/places/location-town.ts";

const towns = ["Grenfell", "Bimbi", "Caragabal", "Greenethorpe", "Quandialla"];

function listing(
  partial: Partial<LocationRecord> & Pick<LocationRecord, "id" | "name">,
): LocationRecord {
  return {
    category: "heritage",
    description: "Listing.",
    geometryStatus: "unlocated",
    lastUpdated: "2026-12-22",
    contentStatus: "client-supplied",
    ...partial,
  };
}

describe("listing towns", () => {
  it("reads the town from the listing address", () => {
    expect(
      locationTown(
        listing({
          id: "old-bimbi-post-office",
          name: "Old Bimbi Post Office",
          address: "Grenfell St, Bimbi",
        }),
        towns,
      ),
    ).toBe("Bimbi");
  });

  it("leaves listings without a supported town unassigned", () => {
    expect(
      locationTown(
        listing({
          id: "conimbla-national-park",
          name: "Conimbla National Park",
          address: "Bumbaldry, Weddin Mountains Region",
        }),
        towns,
      ),
    ).toBeNull();
  });
});
