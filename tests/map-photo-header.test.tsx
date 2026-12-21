import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projectConfigSchema } from "../src/config/schema.ts";
import { MapPhotoHeader } from "../src/modules/map/MapPhotoHeader.tsx";
import { formatZodError } from "../src/core/validation-error.ts";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("mapping photo header", () => {
  it("shows a photo-shaped notice when no photograph is supplied", () => {
    render(
      <MapPhotoHeader
        photo={{
          status: "missing",
          reason: "The client has not provided a photograph.",
        }}
      />,
    );

    expect(
      screen.getByRole("img", {
        name: "Photograph not supplied. The real photo is missing.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/The client has not provided a photograph/),
    ).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: /lookout|shire|beach/i })).not.toBeInTheDocument();
  });

  it("shows the supplied photograph and its credit", () => {
    render(
      <MapPhotoHeader
        photo={{
          status: "supplied",
          src: "/photos/visitor-centre.jpg",
          alt: "Front of the fictional visitor centre",
          credit: "Supplied by the fictional client",
        }}
      />,
    );

    const image = screen.getByRole("img", { name: "Front of the fictional visitor centre" });
    expect(image).toHaveAttribute("src", "/photos/visitor-centre.jpg");
    expect(screen.getByText("Supplied by the fictional client")).toBeInTheDocument();
  });

  it("rejects a supplied header photograph that omits the file", () => {
    const config = JSON.parse(
      readFileSync(
        resolve(process.cwd(), "examples/regional-tourism-destination/project.config.json"),
        "utf8",
      ),
    ) as { map: { headerPhoto: unknown } };
    config.map.headerPhoto = { status: "supplied", alt: "A place", credit: "Unknown" };

    const result = projectConfigSchema.safeParse(config);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(formatZodError(result.error)).toMatch(/src|headerPhoto/);
    }
  });
});
