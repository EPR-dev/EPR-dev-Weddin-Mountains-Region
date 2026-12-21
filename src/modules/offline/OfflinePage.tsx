import { useEffect, useState } from "react";
import {
  downloadProjectContent,
  estimateStorage,
  readOfflineMeta,
  removeDownloadedContent,
  type OfflineMeta,
} from "./offline-store.ts";
import { currentAppUrls } from "./cache-policy.ts";

type OfflinePageProps = {
  mapsOfflineAvailable: boolean;
};

export function OfflinePage({ mapsOfflineAvailable }: OfflinePageProps) {
  const [online, setOnline] = useState(navigator.onLine);
  const [meta, setMeta] = useState<OfflineMeta>(() => readOfflineMeta());
  const [storage, setStorage] = useState("Checking storage…");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");

  useEffect(() => {
    const update = () => {
      setOnline(navigator.onLine);
    };
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    void estimateStorage().then(setStorage);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <section className="card" aria-labelledby="offline-heading">
      <h2 id="offline-heading">Offline downloads</h2>
      <p>
        Download project pages and place information for limited coverage.
        Passport progress and favourites stay on this device and are not stored
        in the application cache.
      </p>
      <p role="status">{online ? "You are online." : "You are offline."}</p>
      <p>
        Offline content: {meta.available ? "available" : "not downloaded yet"}.
      </p>
      <p>
        Estimated download size:{" "}
        {meta.estimatedBytes === null
          ? "unknown until a download finishes"
          : `${meta.estimatedBytes} bytes`}
        .
      </p>
      <p>
        Last successful update:{" "}
        {meta.lastUpdated
          ? new Date(meta.lastUpdated).toLocaleString("en-AU")
          : "none"}
        .
      </p>
      <p>{storage}</p>
      {mapsOfflineAvailable ? (
        <p>The selected map provider permits offline tiles.</p>
      ) : (
        <p>
          Offline maps are not available. Map tiles are not downloaded. Trail
          lists, passport progress, and favourites remain usable.
        </p>
      )}
      {meta.error ? (
        <p className="banner" role="alert">
          {meta.error}
        </p>
      ) : null}
      {progress ? <p role="status">{progress}</p> : null}
      <p className="stop-actions">
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            setProgress("Downloading project content…");
            void downloadProjectContent(currentAppUrls()).then((next) => {
              setMeta(next);
              setBusy(false);
              setProgress(next.available ? "Download finished." : "");
              void estimateStorage().then(setStorage);
            });
          }}
        >
          Download for offline use
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            void removeDownloadedContent().then((next) => {
              setMeta(next);
              setBusy(false);
              setProgress("Downloaded content removed. Saved visitor data was kept.");
              void estimateStorage().then(setStorage);
            });
          }}
        >
          Remove downloaded content
        </button>
      </p>
    </section>
  );
}
