import { describe, expect, it } from "vitest";
import {
  googleMapsEmbedUrl,
  googleMapsOpenUrl,
  readGoogleMapsKey,
} from "../src/modules/map/google-maps.ts";

const view = {
  latitude: -33.9,
  longitude: 148.15,
  zoom: 10,
  source: "Wikipedia Weddin Shire",
};

describe("Google Maps regional embed", () => {
  it("builds the official Embed API view URL when a key is supplied", () => {
    expect(googleMapsEmbedUrl(view, "test-key")).toBe(
      "https://www.google.com/maps/embed/v1/view?key=test-key&center=-33.9%2C148.15&zoom=10&maptype=roadmap",
    );
  });

  it("builds a keyless Google embed URL when no key is supplied", () => {
    expect(googleMapsEmbedUrl(view, "")).toBe(
      "https://maps.google.com/maps?ll=-33.9%2C148.15&z=10&t=m&output=embed&hl=en",
    );
  });

  it("builds a public Google Maps camera URL without a key", () => {
    expect(googleMapsOpenUrl(view)).toBe(
      "https://www.google.com/maps/@-33.9,148.15,10z",
    );
  });

  it("reads an empty key when none is configured", () => {
    expect(readGoogleMapsKey({})).toBe("");
    expect(readGoogleMapsKey({ VITE_GOOGLE_MAPS_KEY: "  abc  " })).toBe("abc");
  });
});
