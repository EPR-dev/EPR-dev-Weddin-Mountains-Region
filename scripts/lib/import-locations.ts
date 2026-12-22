import { readFileSync } from "node:fs";
import { extname } from "node:path";
import {
  locationCollectionSchema,
  type LocationCollection,
  type LocationRecord,
} from "../../src/config/location-schema.ts";
import { parseWithSchema, ProjectValidationError } from "../../src/core/validation-error.ts";
import { parseCsv } from "./csv.ts";

function optional(value: string | undefined): string | undefined {
  return value && value.length > 0 ? value : undefined;
}

function csvRowToLocation(row: Record<string, string>, sourcePath: string): LocationRecord {
  const longitude = optional(row.longitude);
  const latitude = optional(row.latitude);
  const hasCoordinates = longitude !== undefined || latitude !== undefined;

  if (hasCoordinates && (longitude === undefined || latitude === undefined)) {
    throw new ProjectValidationError(
      sourcePath,
      `✖ Location "${row.id ?? "(missing id)"}" has an incomplete coordinate pair. Supply both longitude and latitude, or neither.`,
    );
  }

  const location: Record<string, unknown> = {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    geometryStatus: hasCoordinates ? "verified" : "unlocated",
    lastUpdated: row.lastUpdated,
    contentStatus: row.contentStatus || "client-supplied",
  };

  if (hasCoordinates) {
    location.coordinates = {
      longitude: Number(longitude),
      latitude: Number(latitude),
    };
  }

  const optionalFields = [
    "address",
    "website",
    "bookingUrl",
    "openingHours",
    "interpretiveContent",
  ] as const;
  for (const field of optionalFields) {
    const value = optional(row[field]);
    if (value) {
      location[field] = value;
    }
  }

  return location as LocationRecord;
}

function geoJsonToLocations(data: unknown, sourcePath: string): LocationCollection {
  if (
    typeof data !== "object" ||
    data === null ||
    !("type" in data) ||
    data.type !== "FeatureCollection" ||
    !("features" in data) ||
    !Array.isArray(data.features)
  ) {
    throw new ProjectValidationError(
      sourcePath,
      "✖ GeoJSON import expects a FeatureCollection.",
    );
  }

  const locations = data.features.map((feature, index) => {
    if (typeof feature !== "object" || feature === null) {
      throw new ProjectValidationError(
        sourcePath,
        `✖ Feature ${index} is not an object.`,
      );
    }
    const geometry = "geometry" in feature ? feature.geometry : null;
    const properties =
      "properties" in feature && typeof feature.properties === "object" && feature.properties
        ? (feature.properties as Record<string, unknown>)
        : {};

    if (
      typeof geometry !== "object" ||
      geometry === null ||
      !("type" in geometry) ||
      geometry.type !== "Point" ||
      !("coordinates" in geometry) ||
      !Array.isArray(geometry.coordinates)
    ) {
      throw new ProjectValidationError(
        sourcePath,
        `✖ Feature ${index} must be a Point with supplied coordinates. Coordinates are never invented.`,
      );
    }

    const [longitude, latitude] = geometry.coordinates;
    return {
      ...properties,
      geometryStatus: "verified",
      coordinates: { longitude, latitude },
    };
  });

  return parseWithSchema(
    locationCollectionSchema,
    {
      contentStatus:
        "contentStatus" in data && typeof data.contentStatus === "string"
          ? data.contentStatus
          : "client-supplied",
      locations,
    },
    sourcePath,
  );
}

function gpxToLocations(text: string, sourcePath: string): LocationCollection {
  const waypoints = [...text.matchAll(/<wpt\b([^>]*)>([\s\S]*?)<\/wpt>/g)];
  if (waypoints.length === 0) {
    throw new ProjectValidationError(
      sourcePath,
      "✖ GPX import found no waypoints. Coordinates are never invented.",
    );
  }

  const locations = waypoints.map((match, index) => {
    const attrs = match[1] ?? "";
    const body = match[2] ?? "";
    const lat = /lat="([^"]+)"/.exec(attrs)?.[1];
    const lon = /lon="([^"]+)"/.exec(attrs)?.[1];
    const name = /<name>([^<]+)<\/name>/.exec(body)?.[1];
    const desc = /<desc>([^<]+)<\/desc>/.exec(body)?.[1];
    const comment = /<cmt>([^<]+)<\/cmt>/.exec(body)?.[1];
    const time = /<time>([^<]+)<\/time>/.exec(body)?.[1];
    const lastUpdated = time?.slice(0, 10);
    if (!lat || !lon || !name || !desc || !lastUpdated) {
      throw new ProjectValidationError(
        sourcePath,
        `✖ GPX waypoint ${index + 1} needs a name, a stable id in <desc>, coordinates, and a <time> date. Coordinates and dates are never invented.`,
      );
    }
    return {
      id: desc.trim(),
      name: name.trim(),
      category: "waypoint",
      description: (comment ?? name).trim(),
      geometryStatus: "verified" as const,
      coordinates: { longitude: Number(lon), latitude: Number(lat) },
      lastUpdated,
      contentStatus: "client-supplied" as const,
    };
  });

  return parseWithSchema(
    locationCollectionSchema,
    { contentStatus: "client-supplied", locations },
    sourcePath,
  );
}

export function importLocationsFromFile(filePath: string): LocationCollection {
  const extension = extname(filePath).toLowerCase();
  const raw = readFileSync(filePath, "utf8");

  if (extension === ".csv") {
    const rows = parseCsv(raw);
    if (rows.length === 0) {
      throw new ProjectValidationError(
        filePath,
        "✖ CSV import found no location rows.",
      );
    }
    const missingHeader = ["id", "name", "category", "description", "lastUpdated"].filter(
      (field) => !(field in (rows[0] ?? {})),
    );
    if (missingHeader.length > 0) {
      throw new ProjectValidationError(
        filePath,
        `✖ CSV is missing required columns: ${missingHeader.join(", ")}.`,
      );
    }
    const locations = rows.map((row) => csvRowToLocation(row, filePath));
    return parseWithSchema(
      locationCollectionSchema,
      { contentStatus: "client-supplied", locations },
      filePath,
    );
  }

  if (extension === ".json" || extension === ".geojson") {
    const data = JSON.parse(raw) as unknown;
    if (
      typeof data === "object" &&
      data !== null &&
      "locations" in data
    ) {
      return parseWithSchema(locationCollectionSchema, data, filePath);
    }
    return geoJsonToLocations(data, filePath);
  }

  if (extension === ".gpx") {
    return gpxToLocations(raw, filePath);
  }

  throw new ProjectValidationError(
    filePath,
    "✖ Unsupported import format. Use CSV, GeoJSON, JSON, or GPX.",
  );
}

export function locationsToGeoJson(collection: LocationCollection): unknown {
  return {
    type: "FeatureCollection",
    contentStatus: collection.contentStatus,
    features: collection.locations.map((location) => {
      if (!location.coordinates) {
        throw new ProjectValidationError(
          location.id,
          `✖ Cannot write GeoJSON for unlocated location "${location.id}". Coordinates are never invented.`,
        );
      }
      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [location.coordinates.longitude, location.coordinates.latitude],
        },
        properties: location,
      };
    }),
  };
}
