export function projectStorageKey(projectKey: string, suffix: string): string {
  return `ll:${projectKey}:${suffix}`;
}

export function readJsonStore<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonStore(key: string, value: unknown): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}
