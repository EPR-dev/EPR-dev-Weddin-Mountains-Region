import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { loadAndValidateProject } from "../src/config/load-project.ts";

describe("project scaffolding", () => {
  it("creates a valid unlocated fictional project without secrets", () => {
    const out = mkdtempSync(join(tmpdir(), "ll-scaffold-"));
    try {
      const result = spawnSync(
        process.execPath,
        [
          "--experimental-strip-types",
          "scripts/create-project.ts",
          "--name",
          "Example Walk",
          "--client",
          "Example Org",
          "--archetype",
          "heritage-trail",
          "--region",
          "Example Region",
          "--out",
          out,
          "--hosting",
          "netlify",
        ],
        { encoding: "utf8" },
      );
      expect(result.status).toBe(0);
      const project = loadAndValidateProject(join(out, "project.config.json"));
      expect(project.config.geography.status).toBe("unlocated");
      expect(project.config.features.interactiveMap).toBe(false);
      expect(project.config.publication.authorised).toBe(false);
      expect(project.locations.locations[0]?.coordinates).toBeUndefined();
      const readme = readFileSync(join(out, "README.md"), "utf8");
      expect(readme).not.toMatch(/api[_-]?key\s*[:=]|password\s*[:=]/i);
      expect(readme).toContain("fictional");
      expect(readFileSync(join(out, "netlify.toml"), "utf8")).toContain("index.html");
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });
});
