import type { ProjectConfig } from "../../config/schema.ts";

type HeaderPhoto = ProjectConfig["map"]["headerPhoto"];

type MapPhotoHeaderProps = {
  photo: HeaderPhoto;
};

export function MapPhotoHeader({ photo }: MapPhotoHeaderProps) {
  if (photo.status === "supplied") {
    return (
      <figure className="map-photo-header">
        <img src={photo.src} alt={photo.alt} />
        <figcaption>{photo.credit}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="map-photo-header">
      <div
        className="map-photo-placeholder"
        role="img"
        aria-label="Photograph not supplied. The real photo is missing."
      >
        <p>Photograph not supplied</p>
        <p>The real photo is missing</p>
      </div>
      <figcaption>
        Photograph not supplied. The real photo is missing. {photo.reason}
      </figcaption>
    </figure>
  );
}
