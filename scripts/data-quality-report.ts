import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "../src/config/load-project.ts";
import { ProjectValidationError } from "../src/core/validation-error.ts";

type QualityIssue = {
  level: "error" | "warning";
  message: string;
};

function readArg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) {
    return undefined;
  }
  return process.argv[index + 1];
}

function main(): void {
  const configPath = resolveProjectConfigPath(
    process.cwd(),
    process.env.LL_PROJECT_CONFIG,
  );
  const output = resolve(
    process.cwd(),
    readArg("--output") ?? "data-quality-report.json",
  );

  try {
    const project = loadAndValidateProject(configPath);
    const issues: QualityIssue[] = [];
    const ids = new Set<string>();

    for (const location of project.locations.locations) {
      if (ids.has(location.id)) {
        issues.push({
          level: "error",
          message: `Duplicate location id "${location.id}".`,
        });
      }
      ids.add(location.id);

      if (!location.name || !location.category || !location.description) {
        issues.push({
          level: "error",
          message: `Location "${location.id}" is missing a required field.`,
        });
      }

      if (location.geometryStatus === "verified" && !location.coordinates) {
        issues.push({
          level: "error",
          message: `Location "${location.id}" is marked verified but has no coordinates.`,
        });
      }

      if (location.geometryStatus === "unlocated" && location.coordinates) {
        issues.push({
          level: "error",
          message: `Location "${location.id}" is unlocated but includes coordinates.`,
        });
      }

      if (
        project.config.geography.status === "verified" &&
        location.coordinates
      ) {
        const { west, south, east, north } = project.config.geography.boundingBox;
        const { longitude, latitude } = location.coordinates;
        if (
          longitude < west ||
          longitude > east ||
          latitude < south ||
          latitude > north
        ) {
          issues.push({
            level: "error",
            message: `Location "${location.id}" falls outside the configured project region.`,
          });
        }
      }

      for (const image of location.images ?? []) {
        if (image.src.startsWith("/")) {
          const imagePath = resolve(process.cwd(), "public", image.src.slice(1));
          if (!existsSync(imagePath)) {
            issues.push({
              level: "warning",
              message: `Location "${location.id}" references missing image ${image.src}.`,
            });
          }
        }
      }

      for (const url of [location.website, location.bookingUrl, location.navigationUrl]) {
        if (url && !url.startsWith("https://") && !url.startsWith("/")) {
          issues.push({
            level: "error",
            message: `Location "${location.id}" has an invalid URL "${url}".`,
          });
        }
      }
    }

    const report = {
      configPath,
      generatedAt: new Date().toISOString(),
      locationCount: project.locations.locations.length,
      geographyStatus: project.config.geography.status,
      issues,
    };
    writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
    console.log(`Wrote ${output}`);
    if (issues.some((issue) => issue.level === "error")) {
      process.exitCode = 1;
    }
  } catch (error) {
    if (error instanceof ProjectValidationError || error instanceof Error) {
      console.error(error.message);
    }
    process.exitCode = 1;
  }
}

main();
