import type { LocationRecord } from "../../config/location-schema.ts";
import { locationTown } from "./location-town.ts";

export type AccessFilter = "wheelchairAccess" | "accessibleParking" | "accessibleToilets";

export type LocationFilters = {
  query: string;
  categories: string[];
  access?: AccessFilter[];
  towns?: string[];
  guideTowns?: string[];
};

export function uniqueCategories(locations: LocationRecord[]): string[] {
  return [...new Set(locations.map((location) => location.category))].sort();
}

export function filterLocations(
  locations: LocationRecord[],
  filters: LocationFilters,
): LocationRecord[] {
  const query = filters.query.trim().toLowerCase();

  return locations.filter((location) => {
    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(location.category);
    if (!matchesCategory) {
      return false;
    }
    const selectedTowns = filters.towns ?? [];
    if (selectedTowns.length > 0) {
      const town = locationTown(location, filters.guideTowns ?? selectedTowns);
      if (!town || !selectedTowns.includes(town)) {
        return false;
      }
    }
    const requiredAccess = filters.access ?? [];
    const matchesAccess = requiredAccess.every(
      (field) => location.accessibility?.[field] === "yes",
    );
    if (!matchesAccess) {
      return false;
    }
    if (!query) {
      return true;
    }

    const haystack = [
      location.name,
      location.description,
      location.category,
      ...(location.subcategories ?? []),
      ...(location.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function locationPath(id: string): string {
  return `/places/${id}`;
}

export function parseLocationPath(pathname: string): string | null {
  const match = /^\/places\/([a-z][a-z0-9-]{1,63})\/?$/.exec(pathname);
  return match?.[1] ?? null;
}
