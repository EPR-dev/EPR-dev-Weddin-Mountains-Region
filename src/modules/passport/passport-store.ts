import { projectStorageKey, readJsonStore, writeJsonStore } from "../../core/local-store.ts";

export type PassportProgress = {
  campaigns: Record<string, string[]>;
};

export function passportKey(projectKey: string): string {
  return projectStorageKey(projectKey, "passport");
}

export function readPassportProgress(projectKey: string): PassportProgress {
  const value = readJsonStore<PassportProgress>(passportKey(projectKey), {
    campaigns: {},
  });
  if (!value || typeof value !== "object" || !value.campaigns) {
    return { campaigns: {} };
  }
  return { campaigns: value.campaigns };
}

export function writePassportProgress(
  projectKey: string,
  progress: PassportProgress,
): void {
  writeJsonStore(passportKey(projectKey), progress);
}

export function collectStamp(
  projectKey: string,
  campaignId: string,
  stampId: string,
): PassportProgress {
  const progress = readPassportProgress(projectKey);
  const current = progress.campaigns[campaignId] ?? [];
  if (!current.includes(stampId)) {
    progress.campaigns[campaignId] = [...current, stampId];
    writePassportProgress(projectKey, progress);
  }
  return progress;
}

export function resetPassportProgress(projectKey: string): PassportProgress {
  const empty = { campaigns: {} };
  writePassportProgress(projectKey, empty);
  return empty;
}
