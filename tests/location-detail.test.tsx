import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LocationDetail } from "../src/modules/places/LocationDetail.tsx";
import { loadExample } from "./helpers/render-visitor.tsx";

describe("location detail", () => {
  it("shows a Weddin listing as visitor information, with map fields in record details", () => {
    const project = loadExample("project.config.json");
    const location = project.locations.locations.find(
      (item) => item.id === "vavoom-hair-studio",
    );
    expect(location).toBeDefined();
    if (!location) {
      return;
    }

    render(
      <LocationDetail
        location={location}
        town="Grenfell"
        onNavigate={() => undefined}
      />,
    );

    const listing = screen.getByRole("article");
    expect(
      within(listing).getByRole("heading", { name: "Vavoom Hair Studio" }),
    ).toBeInTheDocument();
    expect(within(listing).getByText("Grenfell · service")).toBeInTheDocument();
    expect(
      within(listing).getByText(/listed in the 2023 visitor guide business directory/i),
    ).toBeInTheDocument();
    expect(within(listing).getByText("62 Main St, Grenfell")).toBeInTheDocument();
    expect(within(listing).getByRole("link", { name: "02 6343 1129" })).toHaveAttribute(
      "href",
      "tel:0263431129",
    );
    expect(
      within(listing).getByRole("link", { name: "vavoomhairstudio@hotmail.com" }),
    ).toHaveAttribute("href", "mailto:vavoomhairstudio@hotmail.com");
    expect(within(listing).queryByText("Hours")).not.toBeInTheDocument();
    expect(within(listing).queryByText("Website")).not.toBeInTheDocument();

    const record = listing.querySelector("details.place-record");
    expect(record).not.toBeNull();
    expect(record).not.toHaveAttribute("open");
    expect(within(record as HTMLElement).getByText("Coordinates")).toBeInTheDocument();
    expect(
      within(record as HTMLElement).getByText(/Google Maps lookup on 22 December 2026/),
    ).toBeInTheDocument();
    expect(
      within(record as HTMLElement).getByText("/places/vavoom-hair-studio"),
    ).toBeInTheDocument();
  });
});
