// @vitest-environment jsdom
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { createFakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { DashboardPage } from "./dashboard-page";

const historyReads = (requests: { path: string; query: URLSearchParams }[], metric: string) =>
  requests.filter((r) => r.path === "/api/history" && r.query.get("metric") === metric);

describe("DashboardPage", () => {
  it("charts site hash rate against nominal, and miners consumption", async () => {
    renderWithApp(<DashboardPage />, { initialPath: "/app/test" });

    expect(await screen.findByText("Site Hash Rate")).toBeTruthy();
    expect(screen.getByText("Nominal Hash Rate")).toBeTruthy();
    expect(await screen.findByText("Miners Consumption")).toBeTruthy();
  });

  it("changes one chart's window without touching the other", async () => {
    const user = userEvent.setup();
    const { gateway, container } = renderWithApp(<DashboardPage />, { initialPath: "/app/test" });
    await screen.findByText("Miners Consumption");
    const powerReads = historyReads(gateway.requests, "power").length;
    const hashrateCard = container.querySelector(".op-centre-lite-history");
    if (!(hashrateCard instanceof HTMLElement)) throw new Error("no hash rate card");

    await user.click(within(hashrateCard).getByText("1 D"));

    await waitFor(() =>
      expect(
        historyReads(gateway.requests, "hashrate").map((r) => r.query.get("interval")),
      ).toContain("30m"),
    );
    expect(historyReads(gateway.requests, "power")).toHaveLength(powerReads);
  });

  it("shows which chart failed to load", async () => {
    const gateway = createFakeGateway();
    gateway.use((request) =>
      request.path === "/api/history" && request.query.get("metric") === "power"
        ? { kind: "error", status: 500, code: "ERR_TEST_FAILURE" }
        : undefined,
    );
    renderWithApp(<DashboardPage />, { gateway, initialPath: "/app/test" });

    expect(await screen.findByText("Could not load power consumption")).toBeTruthy();
    expect(await screen.findByText("Site Hash Rate")).toBeTruthy();
  });
});
