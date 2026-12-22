import { describe, expect, it } from "vitest";
import { parseRoute } from "../src/core/router.ts";

describe("visitor routes", () => {
  it("parses home, directory, and stable place deep links", () => {
    expect(parseRoute("/")).toEqual({ name: "home" });
    expect(parseRoute("/places")).toEqual({ name: "places" });
    expect(parseRoute("/places/cedar-lookout")).toEqual({
      name: "place",
      id: "cedar-lookout",
    });
  });

  it("parses Phase 3 engagement routes", () => {
    expect(parseRoute("/trails")).toEqual({ name: "trails" });
    expect(parseRoute("/trail")).toEqual({ name: "trails" });
    expect(parseRoute("/trails/cedar-drive")).toEqual({
      name: "trail",
      id: "cedar-drive",
    });
    expect(parseRoute("/events/summer-discovery-talk")).toEqual({
      name: "event",
      id: "summer-discovery-talk",
    });
    expect(parseRoute("/passport/stamps/cedar-lookout")).toEqual({
      name: "passport-stamp",
      slug: "cedar-lookout",
    });
    expect(parseRoute("/favourites")).toEqual({ name: "favourites" });
    expect(parseRoute("/offline")).toEqual({ name: "offline" });
    expect(parseRoute("/reports")).toEqual({ name: "reports" });
    expect(parseRoute("/health")).toEqual({ name: "health" });
  });

  it("treats later-phase paths as unavailable sections", () => {
    expect(parseRoute("/stories")).toEqual({ name: "section", path: "/stories" });
  });
});
