import { projectStorageKey, readJsonStore, writeJsonStore } from "../../core/local-store.ts";

export function favouritesKey(projectKey: string): string {
  return projectStorageKey(projectKey, "favourites");
}

export function readFavourites(projectKey: string): string[] {
  const value = readJsonStore<unknown>(favouritesKey(projectKey), []);
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string");
}

export function writeFavourites(projectKey: string, ids: string[]): void {
  writeJsonStore(favouritesKey(projectKey), [...new Set(ids)]);
}

export function toggleFavourite(projectKey: string, locationId: string): string[] {
  const current = readFavourites(projectKey);
  const next = current.includes(locationId)
    ? current.filter((id) => id !== locationId)
    : [...current, locationId];
  writeFavourites(projectKey, next);
  return next;
}
