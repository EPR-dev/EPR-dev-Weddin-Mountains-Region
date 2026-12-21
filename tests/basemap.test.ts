import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadAndValidateProject } from "../src/config/load-project.ts";
import {
  attributionPlainText,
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

  it("keeps OpenStreetMap attribution readable without dropping the credit", () => {
    expect(
      attributionPlainText(
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      ),
    ).toBe("© OpenStreetMap contributors");
  });
});
