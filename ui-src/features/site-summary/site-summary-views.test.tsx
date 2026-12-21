// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createFakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { SiteHeaderStats } from "./site-header-stats";
import { SiteSummaryHomePanel } from "./site-summary-home-panel";

describe("SiteHeaderStats", () => {
  it("shows the site totals and logs the build once", async () => {
    const table = vi.spyOn(console, "table").mockImplementation(() => undefined);
    renderWithApp(<SiteHeaderStats />);

    expect(await screen.findByText("Hashrate")).toBeTruthy();
    expect(await screen.findByText("Consumption")).toBeTruthy();
    expect(screen.getByText("Efficiency")).toBeTruthy();
    await vi.waitFor(() => expect(table).toHaveBeenCalledOnce());
    expect(table.mock.calls[0]?.[0]).toMatchObject({ version: expect.any(String) });
  });

  it("keeps the counts when the meters fail", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/power-meters", 500);
    renderWithApp(<SiteHeaderStats />, { gateway });

    expect(await screen.findByText("Hashrate")).toBeTruthy();
    expect(screen.queryByText("Could not load the site summary")).toBeNull();
  });

  it("says when the summary fails", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/site/summary", 500);
    renderWithApp(<SiteHeaderStats />, { gateway });

    expect(await screen.findByText("Could not load the site summary")).toBeTruthy();
  });
});

describe("SiteSummaryHomePanel", () => {
  it("shows the four site figures as cards", async () => {
    renderWithApp(<SiteSummaryHomePanel />);

    expect(await screen.findByText("Miners online")).toBeTruthy();
    expect(screen.getByText("279 / 288")).toBeTruthy();
    expect(screen.getByText("Efficiency")).toBeTruthy();
  });

  it("shows a dash for the meter figures while they fail", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/power-meters", 500);
    renderWithApp(<SiteSummaryHomePanel />, { gateway });

    expect(await screen.findByText("Miners online")).toBeTruthy();
    expect(screen.getAllByText("-").length).toBeGreaterThanOrEqual(2);
  });

  it("says when the summary fails", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/site/summary", 500);
    renderWithApp(<SiteSummaryHomePanel />, { gateway });

    expect(await screen.findByText("Could not load the site summary")).toBeTruthy();
  });
});
