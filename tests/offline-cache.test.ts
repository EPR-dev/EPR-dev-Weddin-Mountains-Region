import { describe, expect, it } from "vitest";
import {
  isMapTileUrl,
  isVisitorStorageKey,
  shouldCacheRequest,
} from "../src/modules/offline/cache-policy.ts";

describe("offline cache policy", () => {
  it("never treats map tiles as cacheable", () => {
    expect(
      isMapTileUrl("https://tile.openstreetmap.org/12/1/2.png"),
    ).toBe(true);
    expect(shouldCacheRequest("https://tile.openstreetmap.org/12/1/2.png")).toBe(
      false,
    );
  });

  it("keeps visitor storage keys separate from the app cache", () => {
    expect(
      isVisitorStorageKey(
        "ll:https://example.invalid/cedar-ranges-discovery:passport",
      ),
    ).toBe(true);
    expect(isVisitorStorageKey("ll-app-shell-v1")).toBe(false);
  });
});
