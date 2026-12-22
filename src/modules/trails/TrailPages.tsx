import type { LocationRecord } from "../../config/location-schema.ts";
import type { TrailRecord } from "../../config/trail-schema.ts";
import { locationPath } from "../places/filter-locations.ts";

type TrailListProps = {
  trails: TrailRecord[];
  onNavigate: (path: string) => void;
};

type TrailDetailProps = {
  trail: TrailRecord;
  locations: LocationRecord[];
  completedStopIds: string[];
  onNavigate: (path: string) => void;
  onCompleteStop: (locationId: string) => void;
};

function measureLabel(
  label: string,
  measure: { value: number; unit: string; source: "supplied" | "estimated" } | undefined,
): string | null {
  if (!measure) {
    return null;
  }
  const source = measure.source === "supplied" ? "supplied" : "estimated";
  return `${label}: ${measure.value} ${measure.unit} (${source})`;
}

export function TrailList({ trails, onNavigate }: TrailListProps) {
  return (
    <section className="card" aria-labelledby="trails-heading">
      <h2 id="trails-heading">Trails</h2>
      {trails.length === 0 ? (
        <p>No trails are published for this project.</p>
      ) : (
        <ul className="plain-list">
          {trails.map((trail) => (
            <li key={trail.id}>
              <a
                href={`/trails/${trail.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/trails/${trail.id}`);
                }}
              >
                {trail.name}
              </a>
              <p className="muted">{trail.travelMode}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function TrailDetail({
  trail,
  locations,
  completedStopIds,
  onNavigate,
  onCompleteStop,
}: TrailDetailProps) {
  const stops = trail.stops.map((stop) => ({
    ...stop,
    location: locations.find((location) => location.id === stop.locationId),
  }));

  return (
    <article className="card">
      <p>
        <a
          href="/trails"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("/trails");
          }}
        >
          Back to trails
        </a>
      </p>
      <h2>{trail.name}</h2>
      {trail.contentStatus === "fictional" ||
      trail.contentStatus === "illustrative" ? (
        <p className="banner" role="status">
          This trail is {trail.contentStatus}. It is not a real client route.
        </p>
      ) : null}
      <p>{trail.description}</p>
      <p>
        This page lists stops only. It does not draw a route, and it does not
        provide turn-by-turn navigation.
      </p>
      {trail.geometryStatus === "unlocated" ? (
        <p className="banner" role="status">
          No verified route geometry is supplied. Straight lines between stops
          are not shown and are not a walking or driving route.
        </p>
      ) : (
        <p>
          Curated route geometry is supplied for this trail. This phase still
          presents the stop list as the accessible route guide.
        </p>
      )}
      <dl className="detail-list">
        <div>
          <dt>Travel mode</dt>
          <dd>{trail.travelMode}</dd>
        </div>
        {measureLabel("Distance", trail.distance) ? (
          <div>
            <dt>Distance</dt>
            <dd>{measureLabel("Distance", trail.distance)}</dd>
          </div>
        ) : null}
        {measureLabel("Duration", trail.duration) ? (
          <div>
            <dt>Duration</dt>
            <dd>{measureLabel("Duration", trail.duration)}</dd>
          </div>
        ) : null}
        {trail.safety ? (
          <div>
            <dt>Safety</dt>
            <dd>{trail.safety}</dd>
          </div>
        ) : null}
        {trail.seasonalConsiderations ? (
          <div>
            <dt>Seasonal considerations</dt>
            <dd>{trail.seasonalConsiderations}</dd>
          </div>
        ) : null}
      </dl>
      <h3>Stops</h3>
      <ol className="plain-list">
        {stops.map((stop, index) => {
          const previous = stops[index - 1];
          const next = stops[index + 1];
          const completed = completedStopIds.includes(stop.locationId);
          const location = stop.location;
          const previousLocation = previous?.location;
          const nextLocation = next?.location;
          return (
            <li key={stop.locationId} className="trail-stop">
              <p>
                {location ? (
                  <a
                    href={locationPath(location.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(locationPath(location.id));
                    }}
                  >
                    {location.name}
                  </a>
                ) : (
                  stop.locationId
                )}
                {completed ? " · completed" : ""}
              </p>
              <p className="stop-actions">
                {previousLocation ? (
                  <a
                    href={locationPath(previousLocation.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(locationPath(previousLocation.id));
                    }}
                  >
                    Previous stop
                  </a>
                ) : null}
                {nextLocation ? (
                  <a
                    href={locationPath(nextLocation.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(locationPath(nextLocation.id));
                    }}
                  >
                    Next stop
                  </a>
                ) : null}
                <button
                  type="button"
                  disabled={completed}
                  onClick={() => {
                    onCompleteStop(stop.locationId);
                  }}
                >
                  {completed ? "Stop completed" : "Mark stop complete"}
                </button>
                {stop.location?.navigationUrl ? (
                  <a href={stop.location.navigationUrl} rel="noopener noreferrer">
                    Open external navigation
                  </a>
                ) : (
                  <span className="muted">
                    External navigation needs a supplied navigation link.
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ol>
    </article>
  );
}
