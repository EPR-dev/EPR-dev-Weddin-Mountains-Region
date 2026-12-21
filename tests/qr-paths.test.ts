import { describe, expect, it } from "vitest";
import {
  assertPublicQrTarget,
  passportStampPath,
  placeQrPath,
  withCampaign,
} from "../src/modules/qr/paths.ts";

describe("QR paths", () => {
  it("builds stable human-readable paths", () => {
    expect(placeQrPath("cedar-lookout")).toBe("/places/cedar-lookout");
    expect(passportStampPath("cedar-lookout")).toBe(
      "/passport/stamps/cedar-lookout",
    );
    expect(withCampaign("/places/cedar-lookout", "summer-visit")).toBe(
      "/places/cedar-lookout?campaign=summer-visit",
    );
  });

  it("rejects secrets in QR targets", () => {
    expect(() => assertPublicQrTarget("https://example.invalid/?token=abc")).toThrow(
      /secrets/,
    );
  });
});
