import { contentCacheName } from "./cache-policy.ts";

export type OfflineMeta = {
  available: boolean;
  lastUpdated: string | null;
  estimatedBytes: number | null;
  error: string | null;
};

const META_KEY = "ll-offline-meta";

export function readOfflineMeta(): OfflineMeta {
  try {
    const raw = window.localStorage.getItem(META_KEY);
    if (!raw) {
      return {
        available: false,
        lastUpdated: null,
        estimatedBytes: null,
        error: null,
      };
    }
    return JSON.parse(raw) as OfflineMeta;
  } catch {
    return {
      available: false,
      lastUpdated: null,
      estimatedBytes: null,
      error: "Offline status could not be read.",
    };
  }
}

export function writeOfflineMeta(meta: OfflineMeta): void {
  window.localStorage.setItem(META_KEY, JSON.stringify(meta));
}

export async function downloadProjectContent(
  urls: string[],
): Promise<OfflineMeta> {
  if (!("caches" in window)) {
    const meta = {
      available: false,
      lastUpdated: null,
      estimatedBytes: null,
      error: "This browser does not support offline downloads.",
    };
    writeOfflineMeta(meta);
    return meta;
  }

  const cache = await caches.open(contentCacheName());
  let estimatedBytes = 0;

  try {
    for (const url of urls) {
      const response = await fetch(url, { cache: "reload" });
      if (!response.ok) {
        throw new Error(`Download failed for ${url}.`);
      }
      const clone = response.clone();
      const buffer = await clone.arrayBuffer();
      estimatedBytes += buffer.byteLength;
      await cache.put(url, response);
    }
    const meta = {
      available: true,
      lastUpdated: new Date().toISOString(),
      estimatedBytes,
      error: null,
    };
    writeOfflineMeta(meta);
    return meta;
  } catch (error) {
    const meta = {
      available: false,
      lastUpdated: readOfflineMeta().lastUpdated,
      estimatedBytes: null,
      error: error instanceof Error ? error.message : "Download failed.",
    };
    writeOfflineMeta(meta);
    return meta;
  }
}

export async function removeDownloadedContent(): Promise<OfflineMeta> {
  if ("caches" in window) {
    await caches.delete(contentCacheName());
  }
  const meta = {
    available: false,
    lastUpdated: null,
    estimatedBytes: null,
    error: null,
  };
  writeOfflineMeta(meta);
  return meta;
}

export async function estimateStorage(): Promise<string> {
  if (!navigator.storage?.estimate) {
    return "Storage estimate unavailable.";
  }
  const estimate = await navigator.storage.estimate();
  const used = estimate.usage ?? 0;
  const quota = estimate.quota ?? 0;
  const usedMb = (used / (1024 * 1024)).toFixed(1);
  const quotaMb = (quota / (1024 * 1024)).toFixed(0);
  return `${usedMb} MB used of about ${quotaMb} MB.`;
}
