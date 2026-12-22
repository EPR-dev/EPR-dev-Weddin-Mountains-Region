import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type CheckResult = {
  id: string;
  ok: boolean;
  detail: string;
};

type HealthReport = {
  generatedAt: string;
  target: string;
  ok: boolean;
  checks: CheckResult[];
};

function argValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) {
    return undefined;
  }
  return process.argv[index + 1];
}

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8")) as unknown;
}

function checkDist(distDir: string): CheckResult[] {
  const required = [
    "index.html",
    "manifest.webmanifest",
    "sw.js",
    "sitemap.xml",
    "robots.txt",
    "health.json",
    "offline/project-data.json",
  ];
  const checks: CheckResult[] = required.map((file) => {
    const path = resolve(distDir, file);
    return {
      id: `file:${file}`,
      ok: existsSync(path),
      detail: existsSync(path) ? `${file} is present.` : `${file} is missing.`,
    };
  });

  const healthPath = resolve(distDir, "health.json");
  if (existsSync(healthPath)) {
    const health = readJson(healthPath) as Record<string, unknown>;
    const serialized = JSON.stringify(health);
    checks.push({
      id: "health-no-secrets",
      ok: !/api[_-]?key|secret|password|token/i.test(serialized),
      detail: "health.json contains no secret-like fields.",
    });
    checks.push({
      id: "health-status",
      ok: health.status === "ok",
      detail: `health.json status is ${String(health.status)}.`,
    });
  }

  const locationsPath = resolve(distDir, "public-data/locations.json");
  if (existsSync(locationsPath)) {
    const locations = readJson(locationsPath) as {
      locations?: Array<{ id?: string; geometryStatus?: string; coordinates?: unknown }>;
    };
    const invented = (locations.locations ?? []).filter(
      (location) =>
        location.geometryStatus === "unlocated" && location.coordinates !== undefined,
    );
    checks.push({
      id: "public-locations-unlocated",
      ok: invented.length === 0,
      detail:
        invented.length === 0
          ? "Public location export has no invented coordinates."
          : `Unlocated public records include coordinates: ${invented
              .map((location) => location.id)
              .join(", ")}.`,
    });
  }

  const swPath = resolve(distDir, "sw.js");
  if (existsSync(swPath)) {
    const source = readFileSync(swPath, "utf8");
    checks.push({
      id: "sw-skips-tiles",
      ok: source.includes("isMapTileUrl") && source.includes("openstreetmap"),
      detail: "Service worker still refuses map-tile URLs.",
    });
  }

  return checks;
}

async function checkUrl(baseUrl: string): Promise<CheckResult[]> {
  const paths = ["/", "/health.json", "/sitemap.xml", "/robots.txt", "/places/cedar-lookout"];
  const checks: CheckResult[] = [];
  for (const path of paths) {
    const url = new URL(path, baseUrl).toString();
    try {
      const response = await fetch(url);
      checks.push({
        id: `url:${path}`,
        ok: response.ok,
        detail: `${url} returned ${response.status}.`,
      });
    } catch (error) {
      checks.push({
        id: `url:${path}`,
        ok: false,
        detail: `${url} failed: ${error instanceof Error ? error.message : "unknown error"}.`,
      });
    }
  }
  return checks;
}

async function main(): Promise<void> {
  const distDir = resolve(process.cwd(), argValue("--dist") ?? "dist");
  const url = argValue("--url");
  const checks = [...checkDist(distDir)];
  if (url) {
    checks.push(...(await checkUrl(url)));
  }
  const report: HealthReport = {
    generatedAt: new Date().toISOString(),
    target: url ?? distDir,
    ok: checks.every((check) => check.ok),
    checks,
  };
  const output = resolve(process.cwd(), "health-check-report.json");
  writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
  console.log(report.ok ? "Health check passed." : "Health check failed.");
  for (const check of checks) {
    console.log(`${check.ok ? "ok" : "fail"} ${check.id}: ${check.detail}`);
  }
  if (!report.ok) {
    process.exitCode = 1;
  }
}

await main();
