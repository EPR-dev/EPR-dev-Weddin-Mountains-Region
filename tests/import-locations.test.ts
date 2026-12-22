import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { importLocationsFromFile } from "../scripts/lib/import-locations.ts";

function writeTemp(name: string, contents: string): string {
  const directory = mkdtempSync(join(tmpdir(), "ll-import-"));
  const filePath = join(directory, name);
  writeFileSync(filePath, contents);
  return filePath;
}

describe("location import", () => {
  it("imports an unlocated CSV row without inventing coordinates", () => {
    const filePath = writeTemp(
      "locations.csv",
      "id,name,category,description,longitude,latitude,lastUpdated,contentStatus\ncedar-lookout,Cedar Lookout,attraction,Fictional lookout.,,,2026-12-21,fictional\n",
    );
    const collection = importLocationsFromFile(filePath);
    expect(collection.locations[0]?.geometryStatus).toBe("unlocated");
    expect(collection.locations[0]?.coordinates).toBeUndefined();
  });

  it("rejects a CSV row with only one coordinate", () => {
    const filePath = writeTemp(
      "locations.csv",
      "id,name,category,description,longitude,latitude,lastUpdated,contentStatus\ncedar-lookout,Cedar Lookout,attraction,Fictional lookout.,151.2,,2026-12-21,fictional\n",
    );
    expect(() => importLocationsFromFile(filePath)).toThrow(/incomplete coordinate pair/);
  });

  it("rejects duplicate identifiers", () => {
    const filePath = writeTemp(
      "locations.json",
      JSON.stringify({
        contentStatus: "fictional",
        locations: [
          {
            id: "cedar-lookout",
            name: "Cedar Lookout",
            category: "attraction",
            description: "Fictional lookout.",
            geometryStatus: "unlocated",
            lastUpdated: "2026-12-21",
            contentStatus: "fictional",
          },
          {
            id: "cedar-lookout",
            name: "Cedar Lookout again",
            category: "attraction",
            description: "Fictional duplicate.",
            geometryStatus: "unlocated",
            lastUpdated: "2026-12-21",
            contentStatus: "fictional",
          },
        ],
      }),
    );
    expect(() => importLocationsFromFile(filePath)).toThrow(/Duplicate location id/);
  });

  it("rejects invalid coordinates instead of inventing a position", () => {
    const filePath = writeTemp(
      "locations.csv",
      "id,name,category,description,longitude,latitude,lastUpdated,contentStatus\ncedar-lookout,Cedar Lookout,attraction,Fictional lookout.,200,10,2026-12-21,fictional\n",
    );
    expect(() => importLocationsFromFile(filePath)).toThrow(/longitude|Invalid/i);
  });

  it("rejects a CSV row that is missing a required field", () => {
    const filePath = writeTemp(
      "locations.csv",
      "id,name,category,description,longitude,latitude,lastUpdated,contentStatus\ncedar-lookout,,attraction,Fictional lookout.,,,2026-12-21,fictional\n",
    );
    expect(() => importLocationsFromFile(filePath)).toThrow(/name/i);
  });
});
