import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { renderVisitor } from "./helpers/render-visitor.tsx";

describe("visitor engagement", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("shows an unlocated trail without drawing a route", () => {
    window.history.pushState({}, "", "/trails/cedar-drive");
    renderVisitor();

    expect(
      screen.getByRole("heading", { name: "Cedar Ranges Drive" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/straight lines between stops are not shown/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cedar Lookout" })).toBeInTheDocument();
    expect(screen.queryByText(/turn-by-turn directions/i)).not.toBeInTheDocument();
  });

  it("marks a trail stop complete on the device", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/trails/cedar-drive");
    renderVisitor();

    const completeButtons = screen.getAllByRole("button", {
      name: "Mark stop complete",
    });
    const firstComplete = completeButtons[0];
    if (!firstComplete) {
      throw new Error("Expected a trail stop complete button.");
    }
    await user.click(firstComplete);
    expect(screen.getByText("· completed", { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Stop completed" })).toBeDisabled();
  });

  it("collects a QR stamp locally and says it does not prove attendance", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/passport/stamps/cedar-lookout");
    renderVisitor();

    expect(
      screen.getByText(/does not prove attendance/i),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Collect stamp" }));
    expect(
      screen.getByText(/already collected on this device/i),
    ).toBeInTheDocument();
  });

  it("saves a favourite on the device", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/places/cedar-lookout");
    renderVisitor();

    await user.click(screen.getByRole("button", { name: "Save favourite" }));
    window.history.pushState({}, "", "/favourites");
    renderVisitor();
    expect(screen.getByRole("link", { name: "Cedar Lookout" })).toBeInTheDocument();
  });

  it("shows event times in the configured time zone", () => {
    window.history.pushState({}, "", "/events/summer-discovery-talk");
    renderVisitor();

    expect(
      screen.getByRole("heading", { name: "Summer discovery talk" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Australia\/Sydney/).length).toBeGreaterThan(0);
    expect(screen.getByText(/10:00/)).toBeInTheDocument();
  });

  it("shows a cancelled event status", () => {
    window.history.pushState({}, "", "/events/cancelled-garden-walk");
    renderVisitor();

    expect(
      screen.getByRole("heading", { name: "Cancelled garden walk" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Event status: cancelled/i)).toBeInTheDocument();
  });
});
