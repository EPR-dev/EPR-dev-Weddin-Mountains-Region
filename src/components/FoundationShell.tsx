import type { ProjectConfig } from "../config/schema.ts";
import { FEATURE_LABELS } from "../core/feature-labels.ts";

type FoundationShellProps = {
  config: ProjectConfig;
};

export function FoundationShell({ config }: FoundationShellProps) {
  const demonstration =
    config.contentStatus === "fictional" || config.contentStatus === "illustrative";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="shell">
        <header>
          <p className="muted">Legend & Layer Core · Phase 1 foundation</p>
          <h1>{config.project.name}</h1>
          <p>{config.project.description}</p>
        </header>

        <main id="main" tabIndex={-1}>
          {demonstration ? (
            <p className="banner" role="status">
              Demonstration content is {config.contentStatus}. This is not a real
              client deployment, place, or event.
            </p>
          ) : null}

          <section className="card" aria-labelledby="project-heading">
            <h2 id="project-heading">Project</h2>
            <p>
              <strong>Organisation:</strong> {config.project.clientOrganisation}
            </p>
            <p>
              <strong>Type:</strong> {config.project.type}
            </p>
            <p>
              <strong>Region:</strong> {config.project.region}
            </p>
            <p>
              <strong>Time zone:</strong> {config.timeZone}
            </p>
            <p>
              <strong>Geography:</strong>{" "}
              {config.geography.status === "unlocated"
                ? `Unlocated. ${config.geography.reason}`
                : `Verified from ${config.geography.source}`}
            </p>
          </section>

          <section className="card" aria-labelledby="features-heading">
            <h2 id="features-heading">Feature flags</h2>
            <p className="muted">
              Later modules stay off until their phase is implemented. Flags only
              record what a project intends to enable.
            </p>
            <ul className="flag-list">
              {Object.entries(FEATURE_LABELS).map(([key, label]) => {
                const enabled = config.features[key as keyof typeof FEATURE_LABELS];
                return (
                  <li key={key}>
                    <span>{label}</span>
                    <span>{enabled ? "Enabled" : "Disabled"}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
