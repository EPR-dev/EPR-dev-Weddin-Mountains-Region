import { describe, expect, it } from "vitest";
import { loadAndValidateProject } from "../src/config/load-project.ts";
import { locationJsonLd } from "../src/modules/discoverability/structured-data.ts";
import { resolve } from "node:path";

describe("structured data", () => {
  it("omits coordinates for unlocated demonstration places", () => {
    const project = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/regional-tourism-destination/project.config.json",
      ),
    );
    const location = project.locations.locations[0];
    if (!location) {
      throw new Error("Expected a demonstration location.");
    }
    const data = locationJsonLd(project.config, location);
    expect(data.geo).toBeUndefined();
    expect(data.name).toBe(location.name);
  });
});
