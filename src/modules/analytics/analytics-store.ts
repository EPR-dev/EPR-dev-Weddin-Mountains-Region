import { projectStorageKey, readJsonStore, writeJsonStore } from "../../core/local-store.ts";
import {
  assertSafeAnalyticsEvent,
  type AnalyticsEvent,
} from "./event-schema.ts";

export function analyticsKey(projectKey: string): string {
  return projectStorageKey(projectKey, "analytics");
}

export function readAnalyticsEvents(projectKey: string): AnalyticsEvent[] {
  const value = readJsonStore<AnalyticsEvent[]>(analyticsKey(projectKey), []);
  return Array.isArray(value) ? value : [];
}

export function recordAnalyticsEvent(
  projectKey: string,
  event: Omit<AnalyticsEvent, "occurredAt">,
): AnalyticsEvent[] {
  const nextEvent: AnalyticsEvent = {
    ...event,
    occurredAt: new Date().toISOString(),
  };
  assertSafeAnalyticsEvent(nextEvent);
  const events = [...readAnalyticsEvents(projectKey), nextEvent].slice(-500);
  writeJsonStore(analyticsKey(projectKey), events);
  return events;
}

export function sessionEstimateKey(projectKey: string): string {
  return projectStorageKey(projectKey, "session-estimate");
}

export function readSessionEstimate(projectKey: string): number {
  const existing = window.sessionStorage.getItem(sessionEstimateKey(projectKey));
  if (existing) {
    return 1;
  }
  window.sessionStorage.setItem(sessionEstimateKey(projectKey), "1");
  return 1;
}
