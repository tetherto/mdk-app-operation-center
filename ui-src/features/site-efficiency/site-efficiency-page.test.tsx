// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PowerMeters } from "../../api/contract";
import { createFakeGateway, type FakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { SiteEfficiencyPage } from "./site-efficiency-page";

const UNMETERED: PowerMeters = {
  siteMeter: null,
  siteMeterPowerW: 0,
  minersPowerW: 900_000,
  hashrateThs: 50_000,
  meters: [],
};

const servingMeters = (body: PowerMeters): FakeGateway => {
  const gateway = createFakeGateway();
  gateway.use((request) =>
    request.path === "/api/power-meters" ? { kind: "json", body } : undefined,
  );
  return gateway;
};

const renderPage = (gateway: FakeGateway = createFakeGateway()) =>
  renderWithApp(<SiteEfficiencyPage />, { gateway, initialPath: "/app/test/site-efficiency" });

describe("SiteEfficiencyPage", () => {
  it("shows the site against its miners, each meter, and the breakdown", async () => {
    renderPage();

    expect(await screen.findByText("Site efficiency")).toBeTruthy();
    expect(screen.getByText("Miners efficiency")).toBeTruthy();
    expect(screen.getByText("Efficiency per power meter")).toBeTruthy();
    expect(screen.getAllByText("PM-01").length).toBeGreaterThan(0);
    expect(screen.getByText("Consumption breakdown")).toBeTruthy();
    expect(screen.getByText("Site total")).toBeTruthy();
  });

  it("says where meters come from when the site has none", async () => {
    renderPage(servingMeters(UNMETERED));

    expect(await screen.findByText(/No power meter is mapped for this site/)).toBeTruthy();
    expect(screen.queryByText("Consumption breakdown")).toBeNull();
  });

  it("says when the site meter reported nothing", async () => {
    renderPage(
      servingMeters({ ...UNMETERED, siteMeter: { id: "SM-1", powerW: 0, online: false } }),
    );

    expect(await screen.findByText(/The site meter SM-1 reported no reading/)).toBeTruthy();
  });

  it("says a reporting site meter has no container meters beside it", async () => {
    renderPage(
      servingMeters({
        ...UNMETERED,
        siteMeter: { id: "SM-1", powerW: 1_000_000, online: true },
        siteMeterPowerW: 1_000_000,
      }),
    );

    expect(await screen.findByText(/No container power meters/)).toBeTruthy();
  });

  it("names the site meter in the breakdown when there is one", async () => {
    const gateway = createFakeGateway();
    const meters: unknown = gateway.site.powerMeters();
    gateway.use((request) =>
      request.path === "/api/power-meters" && typeof meters === "object" && meters !== null
        ? {
            kind: "json",
            body: { ...meters, siteMeter: { id: "SM-1", powerW: 1_100_000, online: true } },
          }
        : undefined,
    );
    renderPage(gateway);

    expect(await screen.findByText("Site meter (total)")).toBeTruthy();
  });

  it("shows the error when the meters fail to load", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/power-meters", 500);
    renderPage(gateway);

    expect(await screen.findByText(/Could not load/)).toBeTruthy();
  });
});
