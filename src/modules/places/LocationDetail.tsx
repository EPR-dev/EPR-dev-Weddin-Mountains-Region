import type { LocationRecord } from "../../config/location-schema.ts";
import { accessLabel } from "../accessibility/access-label.ts";

type LocationDetailProps = {
  location: LocationRecord;
  town?: string | null;
  favourite?: boolean;
  onNavigate: (path: string) => void;
  onToggleFavourite?: (id: string) => void;
};

export function LocationDetail({
  location,
  town = null,
  favourite = false,
  onNavigate,
  onToggleFavourite,
}: LocationDetailProps) {
  return (
    <article className="card place-detail">
      <p>
        <a
          href="/places"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("/places");
          }}
        >
          Back to places
        </a>
      </p>
      <h2>{location.name}</h2>
      <p className="place-meta">
        {town ? `${town} · ${location.category}` : location.category}
      </p>
      {location.contentStatus === "fictional" ||
      location.contentStatus === "illustrative" ? (
        <p className="banner" role="status">
          This place is {location.contentStatus}. It is not a real client listing.
        </p>
      ) : null}
      <p className="detail-description">{location.description}</p>
      {onToggleFavourite ? (
        <p>
          <button
            type="button"
            aria-pressed={favourite}
            onClick={() => {
              onToggleFavourite(location.id);
            }}
          >
            {favourite ? "Remove favourite" : "Save favourite"}
          </button>
        </p>
      ) : null}
      <p className="muted">Stable QR path: /places/{location.id}</p>
      <dl className="detail-list">
        <div>
          <dt>Category</dt>
          <dd>{location.category}</dd>
        </div>
        <div>
          <dt>Coordinates</dt>
          <dd>
            {location.coordinates
              ? `${location.coordinates.latitude}, ${location.coordinates.longitude}`
              : "Not supplied"}
          </dd>
        </div>
        {location.coordinateSource ? (
          <div>
            <dt>Coordinate source</dt>
            <dd>{location.coordinateSource}</dd>
          </div>
        ) : null}
        {location.address ? (
          <div>
            <dt>Address</dt>
            <dd>{location.address}</dd>
          </div>
        ) : null}
        {location.openingHours ? (
          <div>
            <dt>Opening hours</dt>
            <dd>{location.openingHours}</dd>
          </div>
        ) : null}
        {location.website ? (
          <div>
            <dt>Website</dt>
            <dd>
              <a href={location.website} rel="noopener noreferrer">
                {location.website}
              </a>
            </dd>
          </div>
        ) : null}
        {location.bookingUrl ? (
          <div>
            <dt>Booking</dt>
            <dd>
              <a href={location.bookingUrl} rel="noopener noreferrer">
                {location.bookingUrl}
              </a>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Wheelchair access</dt>
          <dd>{accessLabel(location.accessibility?.wheelchairAccess)}</dd>
        </div>
        <div>
          <dt>Accessible parking</dt>
          <dd>{accessLabel(location.accessibility?.accessibleParking)}</dd>
        </div>
        <div>
          <dt>Accessible toilets</dt>
          <dd>{accessLabel(location.accessibility?.accessibleToilets)}</dd>
        </div>
        {location.accessibility?.pathSurface ? (
          <div>
            <dt>Path surface</dt>
            <dd>{location.accessibility.pathSurface}</dd>
          </div>
        ) : null}
        {location.accessibility?.seating ? (
          <div>
            <dt>Seating</dt>
            <dd>{location.accessibility.seating}</dd>
          </div>
        ) : null}
        {location.accessibility?.gradients ? (
          <div>
            <dt>Gradients</dt>
            <dd>{location.accessibility.gradients}</dd>
          </div>
        ) : null}
        {location.accessibility?.sensoryConsiderations ? (
          <div>
            <dt>Sensory considerations</dt>
            <dd>{location.accessibility.sensoryConsiderations}</dd>
          </div>
        ) : null}
        {location.interpretiveContent ? (
          <div>
            <dt>Interpretation</dt>
            <dd>{location.interpretiveContent}</dd>
          </div>
        ) : null}
        <div>
          <dt>Last updated</dt>
          <dd>{location.lastUpdated}</dd>
        </div>
      </dl>
    </article>
  );
}
