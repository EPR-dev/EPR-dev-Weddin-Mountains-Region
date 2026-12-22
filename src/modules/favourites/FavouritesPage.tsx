import type { LocationRecord } from "../../config/location-schema.ts";
import { locationPath } from "../places/filter-locations.ts";

type FavouritesPageProps = {
  locations: LocationRecord[];
  favouriteIds: string[];
  onNavigate: (path: string) => void;
};

export function FavouritesPage({
  locations,
  favouriteIds,
  onNavigate,
}: FavouritesPageProps) {
  const saved = locations.filter((location) => favouriteIds.includes(location.id));

  return (
    <section className="card" aria-labelledby="favourites-heading">
      <h2 id="favourites-heading">Favourites</h2>
      <p>
        Favourites stay on this device and use stable place identifiers. No
        account is required.
      </p>
      {saved.length === 0 ? (
        <p>No places are saved yet.</p>
      ) : (
        <ul className="plain-list">
          {saved.map((location) => (
            <li key={location.id}>
              <a
                href={locationPath(location.id)}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(locationPath(location.id));
                }}
              >
                {location.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
