import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { projectConfigSchema } from "../src/config/schema.ts";
import { formatZodError } from "../src/core/validation-error.ts";

function readExample(relativePath: string): unknown {
  return JSON.parse(
    readFileSync(resolve(process.cwd(), relativePath), "utf8"),
  ) as unknown;
}

describe("project configuration schema", () => {
  it("accepts each fictional example configuration", () => {
    const paths = [
      "examples/heritage-walking-trail/project.config.json",
      "examples/regional-food-festival/project.config.json",
      "examples/regional-tourism-destination/project.config.json",
      "examples/conservation-interpretation/project.config.json",
    ];

    for (const path of paths) {
      const result = projectConfigSchema.safeParse(readExample(path));
      expect(result.success, path).toBe(true);
    }
  });

  it("accepts the Weddin regional Google map while places stay unlocated", () => {
    const result = projectConfigSchema.safeParse(readExample("project.config.json"));
    expect(result.success).toBe(true);
  });

  it("rejects an interactive map when geography is unlocated", () => {
    const config = readExample(
      "examples/heritage-walking-trail/project.config.json",
    ) as {
      features: { interactiveMap: boolean };
    };
    config.features.interactiveMap = true;

    const result = projectConfigSchema.safeParse(config);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(formatZodError(result.error)).toMatch(/Interactive map cannot be enabled/);
    }
  });

  it("rejects missing feature flags with a readable path", () => {
    const config = readExample(
      "examples/regional-tourism-destination/project.config.json",
    ) as { features: Record<string, boolean> };
    delete config.features.search;

    const result = projectConfigSchema.safeParse(config);
    expect(result.success).toBe(false);
    if (!result.success) {
      const pretty = formatZodError(result.error);
      expect(pretty).toMatch(/features/);
      expect(pretty.length).toBeGreaterThan(10);
    }
  });

  it("rejects placeholder coordinates", () => {
    const config = readExample(
      "examples/regional-tourism-destination/project.config.json",
    ) as Record<string, unknown>;
    config.geography = {
      status: "verified",
      boundingBox: { west: -1, south: -1, east: 1, north: 1 },
      defaultCentre: { longitude: 0, latitude: 0 },
      defaultZoom: 10,
      source: "should-fail",
    };
    config.features = {
      ...(config.features as Record<string, boolean>),
      interactiveMap: false,
    };

    const result = projectConfigSchema.safeParse(config);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(formatZodError(result.error)).toMatch(/0,0/);
    }
  });
});
