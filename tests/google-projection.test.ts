import { describe, expect, it } from "vitest";
import {
  pixelToLatLng,
  projectToPixel,
} from "../src/modules/map/google-projection.ts";

describe("Google map pin projection", () => {
  it("places the camera centre at the middle of the map", () => {
    const point = projectToPixel(
      -33.9,
      148.15,
      { latitude: -33.9, longitude: 148.15, zoom: 10 },
      800,
      600,
    );
    expect(point.x).toBeCloseTo(400, 5);
    expect(point.y).toBeCloseTo(300, 5);
  });

  it("moves a more eastern point to the right of centre", () => {
    const point = projectToPixel(
      -33.9,
      148.2,
      { latitude: -33.9, longitude: 148.15, zoom: 10 },
      800,
      600,
    );
    expect(point.x).toBeGreaterThan(400);
  });

  it("turns a pixel back into the camera centre", () => {
    const camera = { latitude: -33.9, longitude: 148.15, zoom: 10 };
    const point = projectToPixel(-33.9, 148.15, camera, 800, 600);
    const back = pixelToLatLng(point.x, point.y, camera, 800, 600);
    expect(back.latitude).toBeCloseTo(-33.9, 5);
    expect(back.longitude).toBeCloseTo(148.15, 5);
  });
});
