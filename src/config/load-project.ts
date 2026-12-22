import { dirname, resolve } from "node:path";
import {
  eventCollectionSchema,
  type EventCollection,
} from "./event-schema.ts";
import {
  locationCollectionSchema,
  type LocationCollection,
} from "./location-schema.ts";
import {
  passportCollectionSchema,
  type PassportCollection,
} from "./passport-schema.ts";
import { projectConfigSchema, type ProjectConfig } from "./schema.ts";
import {
  trailCollectionSchema,
  type TrailCollection,
} from "./trail-schema.ts";
import { readJsonFile } from "../core/read-json.ts";
import { parseWithSchema, ProjectValidationError } from "../core/validation-error.ts";

export const DEFAULT_PROJECT_CONFIG =
  "examples/regional-tourism-destination/project.config.json";

export const EXAMPLE_PROJECT_CONFIGS = [
  "examples/heritage-walking-trail/project.config.json",
  "examples/regional-food-festival/project.config.json",
  "examples/regional-tourism-destination/project.config.json",
  "examples/conservation-interpretation/project.config.json",
] as const;

export type LoadedProject = {
  configPath: string;
  config: ProjectConfig;
  locations: LocationCollection;
  trails: TrailCollection;
  events: EventCollection;
  passport: PassportCollection;
};

function resolveDataPath(configPath: string, relativePath: string): string {
  return resolve(dirname(configPath), relativePath);
}

export function resolveProjectConfigPath(
  cwd: string,
  envValue: string | undefined,
): string {
  return resolve(cwd, envValue && envValue.length > 0 ? envValue : DEFAULT_PROJECT_CONFIG);
}

export function loadAndValidateProject(configPath: string): LoadedProject {
  const config = parseWithSchema(
    projectConfigSchema,
    readJsonFile(configPath),
    configPath,
  );

  const locationsPath = resolveDataPath(configPath, config.data.locations);
  const trailsPath = resolveDataPath(configPath, config.data.trails);
  const eventsPath = resolveDataPath(configPath, config.data.events);
  const passportPath = resolveDataPath(configPath, config.data.passport);

  const locations = parseWithSchema(
    locationCollectionSchema,
    readJsonFile(locationsPath),
    locationsPath,
  );
  const trails = parseWithSchema(
    trailCollectionSchema,
    readJsonFile(trailsPath),
    trailsPath,
  );
  const events = parseWithSchema(
    eventCollectionSchema,
    readJsonFile(eventsPath),
    eventsPath,
  );
  const passport = parseWithSchema(
    passportCollectionSchema,
    readJsonFile(passportPath),
    passportPath,
  );

  const locationIds = new Set(locations.locations.map((location) => location.id));
  trails.trails.forEach((trail) => {
    trail.stops.forEach((stop) => {
      if (!locationIds.has(stop.locationId)) {
        throw new ProjectValidationError(
          trailsPath,
          `✖ Trail "${trail.id}" refers to unknown location "${stop.locationId}".`,
        );
      }
    });
  });

  if (
    (config.contentStatus === "fictional" || config.contentStatus === "illustrative") &&
    !/fictional|illustrative/i.test(
      `${config.project.name} ${config.project.description} ${config.project.clientOrganisation}`,
    )
  ) {
    throw new ProjectValidationError(
      configPath,
      "✖ Demonstration configurations must identify the project as fictional or illustrative in the name, organisation, or description.",
    );
  }

  if (config.features.interactiveMap) {
    const regionalGoogleView =
      config.geography.status === "unlocated" &&
      config.map.providerId === "google-maps" &&
      Boolean(config.map.regionalView);
    if (!regionalGoogleView) {
      const unverified = locations.locations.filter(
        (location) => location.geometryStatus !== "verified",
      );
      if (unverified.length > 0) {
        throw new ProjectValidationError(
          locationsPath,
          `✖ Interactive map requires verified coordinates. Unlocated locations: ${unverified
            .map((location) => location.id)
            .join(", ")}.`,
        );
      }
    }
  }

  if (config.geography.status === "verified") {
    const { west, south, east, north } = config.geography.boundingBox;
    for (const location of locations.locations) {
      if (!location.coordinates) {
        continue;
      }
      const { longitude, latitude } = location.coordinates;
      if (
        longitude < west ||
        longitude > east ||
        latitude < south ||
        latitude > north
      ) {
        throw new ProjectValidationError(
          locationsPath,
          `✖ Location "${location.id}" falls outside the configured project region.`,
        );
      }
    }
  }

  events.events.forEach((event) => {
    if (event.locationId && !locationIds.has(event.locationId)) {
      throw new ProjectValidationError(
        eventsPath,
        `✖ Event "${event.id}" refers to unknown location "${event.locationId}".`,
      );
    }
  });

  passport.campaigns.forEach((campaign) => {
    campaign.stamps.forEach((stamp) => {
      if (stamp.locationId && !locationIds.has(stamp.locationId)) {
        throw new ProjectValidationError(
          passportPath,
          `✖ Passport stamp "${stamp.id}" refers to unknown location "${stamp.locationId}".`,
        );
      }
    });
  });

  return { configPath, config, locations, trails, events, passport };
}

export function validateAllExampleProjects(cwd: string): LoadedProject[] {
  return EXAMPLE_PROJECT_CONFIGS.map((relativePath) =>
    loadAndValidateProject(resolve(cwd, relativePath)),
  );
}
