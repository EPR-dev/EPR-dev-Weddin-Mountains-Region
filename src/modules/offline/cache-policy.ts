export const APP_CACHE_PREFIX = "ll-app-shell-";
export const CONTENT_CACHE_PREFIX = "ll-content-";
export const CACHE_VERSION = "v2";

export function appCacheName(version = CACHE_VERSION): string {
  return `${APP_CACHE_PREFIX}${version}`;
}

export function contentCacheName(version = CACHE_VERSION): string {
  return `${CONTENT_CACHE_PREFIX}${version}`;
}

export function isVisitorStorageKey(key: string): boolean {
  return /^ll:https:\/\/.+:(favourites|passport|trail-progress)$/.test(key);
}

export function isMapTileUrl(url: string): boolean {
  return /tile\.openstreetmap\.org|\/\d+\/\d+\/\d+\.(png|jpg|jpeg|webp)/i.test(
    url,
  );
}

export function shouldCacheRequest(url: string): boolean {
  if (isMapTileUrl(url)) {
    return false;
  }
  try {
    const parsed = new URL(url, "https://example.invalid");
    return parsed.origin === "https://example.invalid" || parsed.pathname.startsWith("/");
  } catch {
    return false;
  }
}

export function shellUrls(): string[] {
  return [
    "/",
    "/index.html",
    "/manifest.webmanifest",
    "/favicon.svg",
    "/health.json",
    "/offline/project-data.json",
  ];
}

export function currentAppUrls(doc: Document = document): string[] {
  const urls = new Set(shellUrls());
  doc.querySelectorAll("script[src], link[rel='stylesheet']").forEach((node) => {
    const value =
      node instanceof HTMLScriptElement
        ? node.src
        : node instanceof HTMLLinkElement
          ? node.href
          : "";
    if (value) {
      urls.add(value);
    }
  });
  return [...urls];
}
