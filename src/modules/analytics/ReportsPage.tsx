import type { AnalyticsEvent } from "./event-schema.ts";

type ReportsPageProps = {
  events: AnalyticsEvent[];
  demonstration: boolean;
};

function countBy(events: AnalyticsEvent[], key: keyof AnalyticsEvent): Array<[string, number]> {
  const counts = new Map<string, number>();
  for (const event of events) {
    const value = event[key];
    if (typeof value !== "string" || value.length === 0) {
      continue;
    }
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()].sort((left, right) => right[1] - left[1]);
}

export function ReportsPage({ events, demonstration }: ReportsPageProps) {
  const locationViews = countBy(
    events.filter((event) => event.type === "location-view"),
    "locationId",
  );
  const categories = countBy(
    events.filter((event) => event.type === "category-interaction"),
    "category",
  );

  function exportCsv() {
    const rows = [
      "metric,key,count",
      ...locationViews.map(([key, count]) => `location-view,${key},${count}`),
      ...categories.map(([key, count]) => `category-interaction,${key},${count}`),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "demonstration-analytics.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="card" aria-labelledby="reports-heading">
      <h2 id="reports-heading">Engagement reports</h2>
      {demonstration ? (
        <p className="banner" role="status">
          Demonstration data. These figures are local demonstration counts, not
          real visitor analytics.
        </p>
      ) : null}
      <p>
        Page views, interactions, and device-level session estimates are
        different measures. None of them is a verified physical visit.
      </p>
      <p>Recorded events on this device: {events.length}.</p>
      <h3>Most viewed locations</h3>
      {locationViews.length === 0 ? (
        <p>No location views recorded yet.</p>
      ) : (
        <ul className="plain-list">
          {locationViews.map(([id, count]) => (
            <li key={id}>
              {id}: {count}
            </li>
          ))}
        </ul>
      )}
      <h3>Popular categories</h3>
      {categories.length === 0 ? (
        <p>No category interactions recorded yet.</p>
      ) : (
        <ul className="plain-list">
          {categories.map(([id, count]) => (
            <li key={id}>
              {id}: {count}
            </li>
          ))}
        </ul>
      )}
      <p>
        <button type="button" onClick={exportCsv}>
          Export aggregate CSV
        </button>
      </p>
    </section>
  );
}
