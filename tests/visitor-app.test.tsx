import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVisitor } from "./helpers/render-visitor.tsx";

describe("visitor app", () => {
  it("lets a visitor search and open a place without a map", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/");
    renderVisitor();

    expect(
      screen.getByRole("heading", { name: "Cedar Ranges Discovery" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Cedar Ranges Discovery fictional logo" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Photograph not supplied. The real photo is missing.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/interactive map is turned off for this project/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Location list" })).toBeInTheDocument();

    await user.type(screen.getByLabelText("Search places"), "bakehouse");
    expect(screen.getByRole("link", { name: "Ranges Bakehouse" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Cedar Lookout" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Ranges Bakehouse" }));
    expect(
      screen.getByRole("heading", { name: "Ranges Bakehouse" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });

  it("opens a stable deep link without using the map", () => {
    window.history.pushState({}, "", "/places/cedar-lookout");
    renderVisitor();

    expect(
      screen.getByRole("heading", { name: "Cedar Lookout" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to places" })).toBeInTheDocument();
  });

  it("shows the Weddin dashboard map with client branding", () => {
    window.history.pushState({}, "", "/");
    renderVisitor("project.config.json");

    expect(
      screen.getByRole("heading", { level: 1, name: "Weddin Mountains Region" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Weddin Shire Council").length).toBeGreaterThan(0);
    expect(screen.queryByText("Legend & Layer Core")).not.toBeInTheDocument();
    expect(
      screen.getByTitle("Google map of Weddin Mountains Region, NSW"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Search places")).toBeInTheDocument();
    expect(
      screen.getAllByText(/place pins use coordinates returned by Google Maps/i)
        .length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(/112 place pins from Google Maps/i)).toBeInTheDocument();
    expect(screen.getByText("Pin key")).toBeInTheDocument();
    const legend = screen.getByLabelText("Pin categories");
    expect(within(legend).getByText("food")).toBeInTheDocument();
    expect(within(legend).queryByText("region")).not.toBeInTheDocument();
    expect(
      screen.queryByText(/VITE_GOOGLE_MAPS_KEY/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/not a real client listing/i),
    ).not.toBeInTheDocument();
  });

  it("filters Weddin map pins with search and category", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/");
    renderVisitor("project.config.json");

    await user.type(screen.getByLabelText("Search places"), "Henry Lawson");
    expect(screen.getByText(/2 place pins from Google Maps/i)).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Search places"));
    await user.click(screen.getByLabelText("food"));
    expect(screen.getByText(/15 place pins from Google Maps/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Grenfell Museum & Historical Society" }),
    ).not.toBeInTheDocument();
  });

  it("filters the list by category", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/places");
    renderVisitor();

    await user.click(screen.getByLabelText("food"));
    expect(screen.getByRole("link", { name: "Ranges Bakehouse" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Cedar Lookout" })).not.toBeInTheDocument();
  });
});
