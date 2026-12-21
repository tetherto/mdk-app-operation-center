// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import "../../test-utils/dom";

import { ContainerDetailPage } from "../container-detail/container-detail-page";
import { DashboardPage } from "../dashboard/dashboard-page";
import { ExplorerPage } from "../explorer/explorer-page";
import { SiteEfficiencyPage } from "../site-efficiency/site-efficiency-page";
import { SiteOverviewPage } from "../site-overview/site-overview-page";
import { SiteHeaderStats } from "../site-summary/site-header-stats";
import { SiteSummaryHomePanel } from "../site-summary/site-summary-home-panel";
import { renderWithApp } from "../../test-utils/render";



describe("probe", () => {
  it.each([
    ["dashboard", <DashboardPage />, "/app/test", "*"],
    ["overview", <SiteOverviewPage />, "/app/test/site-overview", "*"],
    ["efficiency", <SiteEfficiencyPage />, "/app/test/site-efficiency", "*"],
    ["explorer", <ExplorerPage />, "/app/test/explorer", "*"],
    ["detail", <ContainerDetailPage />, "/app/test/explorer/containers/container-1", "/app/test/explorer/containers/:id/:tab?"],
    ["detail-power", <ContainerDetailPage />, "/app/test/explorer/containers/container-1/power-adjustment", "/app/test/explorer/containers/:id/:tab?"],
    ["detail-charts", <ContainerDetailPage />, "/app/test/explorer/containers/container-1/charts", "/app/test/explorer/containers/:id/:tab?"],
    ["detail-heatmap", <ContainerDetailPage />, "/app/test/explorer/containers/container-1/heatmap", "/app/test/explorer/containers/:id/:tab?"],
    ["header", <SiteHeaderStats />, "/", "*"],
    ["panel", <SiteSummaryHomePanel />, "/", "*"],
  ] as const)("%s", async (_name, ui, initialPath, routePath) => {
    const { container } = renderWithApp(ui, { initialPath, routePath });
    await new Promise((r) => setTimeout(r, 800));
    console.log(_name, "::", container.textContent?.slice(0, 400));
    expect(screen).toBeTruthy();
  });
});
