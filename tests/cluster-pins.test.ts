import { describe, expect, it } from "vitest";
import {
  clusterProjectedPins,
  clusterRadiusForZoom,
} from "../src/modules/map/cluster-pins.ts";

describe("projected pin clustering", () => {
  it("groups overlapping pins and leaves isolated pins alone", () => {
    const clusters = clusterProjectedPins(
      [
        { id: "a", x: 10, y: 10 },
        { id: "b", x: 18, y: 12 },
        { id: "c", x: 200, y: 200 },
      ],
      20,
    );

    expect(clusters).toHaveLength(2);
    expect(clusters[0]?.memberIds.sort()).toEqual(["a", "b"]);
    expect(clusters[1]?.memberIds).toEqual(["c"]);
  });

  it("stops clustering once the map is zoomed in", () => {
    expect(clusterRadiusForZoom(10)).toBeGreaterThan(0);
    expect(clusterRadiusForZoom(15)).toBe(0);
    expect(
      clusterProjectedPins(
        [
          { id: "a", x: 10, y: 10 },
          { id: "b", x: 12, y: 11 },
        ],
        clusterRadiusForZoom(15),
      ),
    ).toHaveLength(2);
  });
});
