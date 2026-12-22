import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadAndValidateProject } from "../src/config/load-project.ts";
import {
  attributionPlainText,
  hasRegionalGoogleMap,
  mapUnavailableReason,
  resolveBasemap,
} from "../src/modules/map/basemap.ts";

describe("basemap adapter", () => {
  it("keeps the map unavailable for the approved unlocated examples", () => {
    const project = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/regional-tourism-destination/project.config.json",
      ),
    );
    expect(resolveBasemap(project.config)).toBeNull();
    expect(mapUnavailableReason(project.config)).toMatch(/interactive map is turned off/i);
  });

  it("allows the Weddin regional Google map with Google-matched pins", () => {
    const project = loadAndValidateProject(
      resolve(process.cwd(), "project.config.json"),
    );
    expect(hasRegionalGoogleMap(project.config)).toBe(true);
    expect(mapUnavailableReason(project.config)).toBeNull();
    expect(resolveBasemap(project.config)).toBeNull();
    const pinned = project.locations.locations.filter(
      (location) => location.geometryStatus === "verified",
    );
    const unmatched = project.locations.locations.filter(
      (location) => location.geometryStatus === "unlocated",
    );
    expect(pinned.length).toBeGreaterThan(0);
    expect(unmatched.length).toBeGreaterThan(0);
    expect(pinned.every((location) => location.coordinates && location.coordinateSource)).toBe(
      true,
    );
    expect(unmatched.every((location) => location.coordinates === undefined)).toBe(true);
  });

  it("keeps OpenStreetMap attribution readable without dropping the credit", () => {
    expect(
      attributionPlainText(
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      ),
    ).toBe("© OpenStreetMap contributors");
  });
});
