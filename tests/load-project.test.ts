import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  loadAndValidateProject,
  validateAllExampleProjects,
} from "../src/config/load-project.ts";

describe("project loader", () => {
  it("loads and validates every example project", () => {
    const projects = validateAllExampleProjects(process.cwd());
    expect(projects).toHaveLength(4);
    for (const project of projects) {
      expect(project.config.contentStatus).toBe("fictional");
      expect(project.config.geography.status).toBe("unlocated");
      expect(project.config.features.interactiveMap).toBe(false);
    }
  });

  it("loads the default tourism example", () => {
    const project = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/regional-tourism-destination/project.config.json",
      ),
    );
    expect(project.config.project.name).toMatch(/Cedar Ranges/);
    expect(project.trails.trails.length).toBeGreaterThan(0);
    expect(project.events.events.length).toBeGreaterThan(0);
    expect(project.passport.campaigns.length).toBeGreaterThan(0);
  });
});
