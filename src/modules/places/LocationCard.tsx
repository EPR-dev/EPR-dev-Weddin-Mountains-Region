import type { LocationRecord } from "../../config/location-schema.ts";
import { locationPath } from "./filter-locations.ts";

type LocationCardProps = {
  location: LocationRecord;
  town?: string | null;
  selected: boolean;
  favourite?: boolean;
  onSelect: (id: string) => void;
  onToggleFavourite?: (id: string) => void;
};

export function LocationCard({
  location,
  town = null,
  selected,
  favourite = false,
  onSelect,
  onToggleFavourite,
}: LocationCardProps) {
  return (
    <article className={selected ? "location-card selected" : "location-card"}>
      <h3>
        <a
          href={locationPath(location.id)}
          onClick={(event) => {
            event.preventDefault();
            onSelect(location.id);
          }}
        >
          {location.name}
        </a>
      </h3>
      <p className="muted">
        {town ? `${town} · ${location.category}` : location.category}
      </p>
      <p>{location.description}</p>
      {location.geometryStatus === "unlocated" ? (
        <p className="muted">No verified coordinates are supplied for this place.</p>
      ) : null}
      {onToggleFavourite ? (
        <button
          type="button"
          aria-pressed={favourite}
          onClick={() => {
            onToggleFavourite(location.id);
          }}
        >
          {favourite ? "Remove favourite" : "Save favourite"}
        </button>
      ) : null}
    </article>
  );
}
