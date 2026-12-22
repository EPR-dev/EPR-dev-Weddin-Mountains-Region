import type { LocationRecord } from "../../config/location-schema.ts";

function townPattern(town: string): RegExp {
  return new RegExp(`\\b${town.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
}

function lastTownInText(text: string, towns: string[]): string | null {
  let lastIndex = -1;
  let lastTown: string | null = null;
  for (const town of towns) {
    const pattern = townPattern(town);
    const matches = text.matchAll(new RegExp(pattern.source, "gi"));
    for (const match of matches) {
      if (match.index !== undefined && match.index >= lastIndex) {
        lastIndex = match.index;
        lastTown = town;
      }
    }
  }
  return lastTown;
}

export function locationTown(
  location: LocationRecord,
  towns: string[],
): string | null {
  if (towns.length === 0) {
    return null;
  }

  if (location.address) {
    const fromAddress = lastTownInText(location.address, towns);
    if (fromAddress) {
      return fromAddress;
    }
  }

  const namedTown = towns.find(
    (town) => town.toLowerCase() === location.name.toLowerCase(),
  );
  if (namedTown) {
    return namedTown;
  }

  const nameHits = towns.filter((town) => townPattern(town).test(location.name));
  if (nameHits.length === 1) {
    return nameHits[0] ?? null;
  }

  const idHits = towns.filter((town) =>
    location.id.includes(town.toLowerCase()),
  );
  if (idHits.length === 1) {
    return idHits[0] ?? null;
  }

  return null;
}

export function townsPresentInListings(
  locations: LocationRecord[],
  towns: string[],
): string[] {
  return towns.filter((town) =>
    locations.some((location) => locationTown(location, towns) === town),
  );
}
