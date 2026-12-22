import type { EventRecord } from "../../config/event-schema.ts";
import type { LocationRecord } from "../../config/location-schema.ts";
import type { ProjectConfig } from "../../config/schema.ts";
import type { TrailRecord } from "../../config/trail-schema.ts";

export function locationJsonLd(
  config: ProjectConfig,
  location: LocationRecord,
): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: location.name,
    description: location.description,
    url: `${config.project.websiteUrl.replace(/\/$/, "")}/places/${location.id}`,
    dateModified: location.lastUpdated,
  };
  if (location.coordinates) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: location.coordinates.latitude,
      longitude: location.coordinates.longitude,
    };
  }
  return data;
}

export function trailJsonLd(
  config: ProjectConfig,
  trail: TrailRecord,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trail.name,
    description: trail.description,
    url: `${config.project.websiteUrl.replace(/\/$/, "")}/trails/${trail.id}`,
  };
}

export function eventJsonLd(
  config: ProjectConfig,
  event: EventRecord,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description,
    startDate: event.start,
    endDate: event.end,
    eventStatus:
      event.status === "cancelled"
        ? "https://schema.org/EventCancelled"
        : "https://schema.org/EventScheduled",
    url: `${config.project.websiteUrl.replace(/\/$/, "")}/events/${event.id}`,
  };
}
