import type { LocationRecord } from "../../config/location-schema.ts";
import { accessLabel } from "../accessibility/access-label.ts";

type LocationDetailProps = {
  location: LocationRecord;
  town?: string | null;
  favourite?: boolean;
  onNavigate: (path: string) => void;
  onToggleFavourite?: (id: string) => void;
};

function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function listingWebsite(location: LocationRecord): string | undefined {
  return location.website ?? location.contact?.website;
}

export function LocationDetail({
  location,
  town = null,
  favourite = false,
  onNavigate,
  onToggleFavourite,
}: LocationDetailProps) {
  const website = listingWebsite(location);
  const phone = location.contact?.phone;
  const email = location.contact?.email;
  const hasVisitorFacts = Boolean(
    location.address || phone || email || website || location.openingHours || location.bookingUrl,
  );
  const hasAccessNotes = Boolean(
    location.accessibility?.wheelchairAccess ||
      location.accessibility?.accessibleParking ||
      location.accessibility?.accessibleToilets ||
      location.accessibility?.pathSurface ||
      location.accessibility?.seating ||
      location.accessibility?.gradients ||
      location.accessibility?.sensoryConsiderations,
  );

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
      {hasVisitorFacts ? (
        <dl className="place-facts">
          {location.address ? (
            <div>
              <dt>Address</dt>
              <dd>{location.address}</dd>
            </div>
          ) : null}
          {phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={phoneHref(phone)}>{phone}</a>
              </dd>
            </div>
          ) : null}
          {email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
          ) : null}
          {website ? (
            <div>
              <dt>Website</dt>
              <dd>
                <a href={website} rel="noopener noreferrer">
                  {website}
                </a>
              </dd>
            </div>
          ) : null}
          {location.openingHours ? (
            <div>
              <dt>Hours</dt>
              <dd>{location.openingHours}</dd>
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
        </dl>
      ) : null}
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
      {hasAccessNotes ? (
        <section className="place-access" aria-labelledby="place-access-heading">
          <h3 id="place-access-heading">Access</h3>
          <dl className="place-facts">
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
          </dl>
        </section>
      ) : null}
      {location.interpretiveContent ? (
        <section className="place-interpretation">
          <h3>About this place</h3>
          <p>{location.interpretiveContent}</p>
        </section>
      ) : null}
      <details className="place-record">
        <summary>Record details</summary>
        <dl className="detail-list">
          <div>
            <dt>Stable QR path</dt>
            <dd>/places/{location.id}</dd>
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
          <div>
            <dt>Last updated</dt>
            <dd>{location.lastUpdated}</dd>
          </div>
        </dl>
      </details>
    </article>
  );
}
