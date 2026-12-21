import type { FeatureFlags } from "../config/schema.ts";

export const FEATURE_LABELS: Record<keyof FeatureFlags, string> = {
  interactiveMap: "Interactive map",
  locationDirectory: "Location directory",
  categoryFilters: "Category filters",
  gpsLocation: "GPS location",
  search: "Search",
  digitalPassport: "Digital passport",
  walkingTrails: "Walking trails",
  drivingTrails: "Driving trails",
  events: "Events",
  workshops: "Workshops",
  itineraryBuilder: "Itinerary builder",
  qrCodes: "QR codes",
  offlineDownloads: "Offline downloads",
  storytelling: "Storytelling",
  analytics: "Analytics",
  multilingual: "Multilingual content",
  externalBookingLinks: "External booking links",
  favourites: "Favourites",
  accessibilityFilters: "Accessibility filters",
};
