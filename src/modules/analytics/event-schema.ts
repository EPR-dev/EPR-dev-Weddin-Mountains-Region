export const ANALYTICS_EVENT_TYPES = [
  "project-visit",
  "location-view",
  "category-interaction",
  "search",
  "trail-start",
  "trail-complete",
  "passport-stamp",
  "passport-complete",
  "booking-click",
  "qr-entry",
  "offline-download",
  "content-engagement",
  "navigation-click",
] as const;

export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number];

export type AnalyticsEvent = {
  type: AnalyticsEventType;
  path: string;
  occurredAt: string;
  locationId?: string;
  category?: string;
  trailId?: string;
};

const FORBIDDEN = /email|name|latitude|longitude|fingerprint|userAgent/i;

export function assertSafeAnalyticsEvent(event: AnalyticsEvent): void {
  const payload = JSON.stringify(event);
  if (FORBIDDEN.test(payload)) {
    throw new Error("Analytics events must not include personal or precise location data.");
  }
  if (!ANALYTICS_EVENT_TYPES.includes(event.type)) {
    throw new Error("Unknown analytics event type.");
  }
}
