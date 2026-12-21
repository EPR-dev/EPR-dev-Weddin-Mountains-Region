import { projectStorageKey, readJsonStore, writeJsonStore } from "../../core/local-store.ts";

export function trailProgressKey(projectKey: string): string {
  return projectStorageKey(projectKey, "trail-progress");
}

export function readTrailProgress(projectKey: string): Record<string, string[]> {
  const value = readJsonStore<Record<string, string[]>>(
    trailProgressKey(projectKey),
    {},
  );
  return value && typeof value === "object" ? value : {};
}

export function markTrailStop(
  projectKey: string,
  trailId: string,
  locationId: string,
): Record<string, string[]> {
  const progress = readTrailProgress(projectKey);
  const current = progress[trailId] ?? [];
  if (!current.includes(locationId)) {
    progress[trailId] = [...current, locationId];
    writeJsonStore(trailProgressKey(projectKey), progress);
  }
  return progress;
}
