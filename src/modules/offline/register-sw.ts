import { currentAppUrls } from "./cache-policy.ts";

export function registerServiceWorker(): void {
  if (!("serviceWorker" in navigator)) {
    return;
  }
  if (!import.meta.env.PROD) {
    return;
  }
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js").then(() =>
      navigator.serviceWorker.ready.then((registration) => {
        registration.active?.postMessage({ urls: currentAppUrls() });
      }),
    );
  });
}
