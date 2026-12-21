import { useEffect, useState } from "react";

type HealthDocument = {
  status: string;
  project: string;
  contentStatus: string;
  geography: string;
  mapEnabled: boolean;
};

export function HealthPage() {
  const [health, setHealth] = useState<HealthDocument | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/health.json")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Health document is unavailable.");
        }
        return (await response.json()) as HealthDocument;
      })
      .then((document) => {
        if (!cancelled) {
          setHealth(document);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("The health document could not be loaded.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="card">
      <h2>Deployment health</h2>
      <p>
        This page reports whether the published files loaded. It does not include
        secrets, visitor names, or precise visitor location.
      </p>
      {error ? <p role="alert">{error}</p> : null}
      {health ? (
        <dl className="detail-list">
          <div>
            <dt>Status</dt>
            <dd>{health.status}</dd>
          </div>
          <div>
            <dt>Project</dt>
            <dd>{health.project}</dd>
          </div>
          <div>
            <dt>Content</dt>
            <dd>{health.contentStatus}</dd>
          </div>
          <div>
            <dt>Geography</dt>
            <dd>{health.geography}</dd>
          </div>
          <div>
            <dt>Interactive map</dt>
            <dd>{health.mapEnabled ? "enabled" : "off"}</dd>
          </div>
        </dl>
      ) : null}
      {!health && !error ? <p>Loading health document.</p> : null}
    </section>
  );
}
