import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("health check", () => {
  it("fails when critical build files are missing", () => {
    const dist = mkdtempSync(join(tmpdir(), "ll-health-"));
    try {
      mkdirSync(join(dist, "offline"));
      writeFileSync(join(dist, "index.html"), "<html></html>");
      const result = spawnSync(
        process.execPath,
        ["--experimental-strip-types", "scripts/health-check.ts", "--dist", dist],
        { encoding: "utf8" },
      );
      expect(result.status).toBe(1);
      expect(result.stdout).toContain("Health check failed.");
    } finally {
      rmSync(dist, { recursive: true, force: true });
    }
  });
});
