import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  importLocationsFromFile,
  locationsToGeoJson,
} from "./lib/import-locations.ts";
import { ProjectValidationError } from "../src/core/validation-error.ts";

function readArg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) {
    return undefined;
  }
  return process.argv[index + 1];
}

function main(): void {
  const input = readArg("--input");
  const output = readArg("--output");
  const geojson = process.argv.includes("--geojson");

  if (!input || !output) {
    console.error(
      "Usage: node --experimental-strip-types scripts/import-locations.ts --input <file> --output <file> [--geojson]",
    );
    process.exitCode = 1;
    return;
  }

  try {
    const collection = importLocationsFromFile(resolve(process.cwd(), input));
    const payload = geojson ? locationsToGeoJson(collection) : collection;
    writeFileSync(resolve(process.cwd(), output), `${JSON.stringify(payload, null, 2)}\n`);
    console.log(`Imported ${collection.locations.length} locations to ${output}`);
  } catch (error) {
    if (error instanceof ProjectValidationError || error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Import failed.");
    }
    process.exitCode = 1;
  }
}

main();
