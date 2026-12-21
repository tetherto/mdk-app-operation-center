// @vitest-environment jsdom
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { recordDownloads } from "../../test-utils/downloads";
import { createFakeGateway, type FakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { ContainerDetailPage } from "./container-detail-page";

const ROUTE = "explorer/containers/:id/:tab?";

const Location = () => <output aria-label="location">{useLocation().pathname}</output>;

const renderPage = (path: string, gateway: FakeGateway = createFakeGateway()) =>
  renderWithApp(<ContainerDetailPage />, {
    gateway,
    initialPath: `/app/test/explorer/containers/${path}`,
    mountPath: "/app/test",
    routePath: ROUTE,
    outsideRoute: <Location />,
  });

const location = () => screen.getByRole("status", { name: "location" }).textContent;
const socket = (position: string) =>
  screen.findByRole("button", { name: new RegExp(`^Socket ${position},`) });

describe("ContainerDetailPage", () => {
  it("opens on the layout of the container", async () => {
    renderPage("container-1");

    expect(await screen.findByText("MicroBT WhatsMiner M56 · 72 miners")).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Layout", selected: true })).toBeTruthy();
    expect(screen.getByText("Select a socket to see its miner.")).toBeTruthy();
  });

  it("shows the selected socket's miner on the layout", async () => {
    const user = userEvent.setup();
    renderPage("container-1/layout");

    await user.click(await socket("1-1-2"));

    expect(await screen.findByText(/Socket 1-1-2/)).toBeTruthy();
    expect(screen.queryByText("Select a socket to see its miner.")).toBeNull();
  });

  it("opens Layout for a tab it does not know", async () => {
    renderPage("container-1/nonsense");

    expect(await screen.findByRole("tab", { name: "Layout", selected: true })).toBeTruthy();
  });

  it("keeps the open tab in the URL", async () => {
    const user = userEvent.setup();
    renderPage("container-1");

    await user.click(await screen.findByRole("tab", { name: "Charts" }));

    expect(location()).toBe("/app/test/explorer/containers/container-1/charts");
    expect(await screen.findByText("Container Consumption")).toBeTruthy();
  });

  it("links back to the site overview", async () => {
    const user = userEvent.setup();
    renderPage("container-1/heatmap");

    await user.click(await screen.findByRole("link", { name: "Site Overview" }));

    expect(location()).toBe("/app/test/site-overview");
  });

  it("exports the sockets and prints the layout", async () => {
    const user = userEvent.setup();
    const saved = recordDownloads();
    const print = vi.spyOn(window, "print").mockImplementation(() => undefined);
    renderPage("container-1");
    await socket("1-1-1");

    await user.click(screen.getByRole("button", { name: "Export" }));
    await user.click(screen.getByRole("button", { name: "Print" }));

    expect(saved).toHaveLength(1);
    expect(saved[0]?.name).toMatch(/\.csv$/);
    expect(((await saved[0]?.blob.text()) ?? "").split("\n").length).toBeGreaterThan(72);
    expect(print).toHaveBeenCalledOnce();
  });

  it("says when the site has no such container", async () => {
    renderPage("container-99");

    expect(await screen.findByText("Container not found")).toBeTruthy();
    expect(screen.getByText('This site has no container "container-99".')).toBeTruthy();
  });

  it("shows the error when the layout fails to load", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/containers/container-1/layout", 502);
    renderPage("container-1", gateway);

    expect(await screen.findByText("Could not load the container")).toBeTruthy();
  });

  it("shows the hosted demo notice above the tabs", async () => {
    renderPage("container-1", createFakeGateway({ commandsEnabled: false }));

    expect(await screen.findByText(/can't send commands to miners/)).toBeTruthy();
  });
});

describe("ContainerDetailPage heatmap", () => {
  it("colours by the picked metric", async () => {
    const user = userEvent.setup();
    renderPage("container-1/heatmap");

    const metric = await screen.findByRole("combobox", { name: "Metric" });
    expect(metric.textContent).toBe("Inlet temperature");
    await user.click(metric);
    const options = await screen.findAllByRole("option");
    const other = options.find((option) => option.textContent !== "Inlet temperature");
    if (other === undefined) throw new Error("only one heatmap metric");
    await user.click(other);

    expect(screen.getByRole("combobox", { name: "Metric" }).textContent).toBe(other.textContent);
  });

  it("downloads the selected miner's logs under the name the route gives", async () => {
    const user = userEvent.setup();
    const saved = recordDownloads();
    const { gateway } = renderPage("container-1/heatmap");

    await user.click(await socket("1-1-2"));
    expect(await screen.findByText("HT00101002")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Download Logs" }));

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0]?.name).toMatch(/-logs\.txt$/);
    expect(await saved[0]?.blob.text()).toContain("boot HT00101002");
    expect(gateway.requests.some((r) => /^\/api\/miners\/.+\/logs$/.test(r.path))).toBe(true);
  });

  it("saves nothing when the logs fail to download", async () => {
    const user = userEvent.setup();
    const saved = recordDownloads();
    const gateway = createFakeGateway();
    gateway.use((request) =>
      request.path.endsWith("/logs")
        ? { kind: "error", status: 404, code: "ERR_MINER_NOT_FOUND" }
        : undefined,
    );
    renderPage("container-1/heatmap", gateway);

    await user.click(await socket("1-1-3"));
    const download = await screen.findByRole("button", { name: "Download Logs" });
    await user.click(download);

    await waitFor(() => expect(gateway.requests.some((r) => r.path.endsWith("/logs"))).toBe(true));
    await waitFor(() => expect(download).toHaveProperty("disabled", false));
    expect(saved).toHaveLength(0);
  });

  it("sends the selected miner a power mode", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage("container-1/heatmap");

    await user.click(await socket("1-1-2"));
    const trigger = await screen.findByRole("combobox", { name: /^Set power mode of / });
    await waitFor(() => expect(trigger).toHaveProperty("disabled", false));
    await user.click(trigger);
    await user.click(await screen.findByRole("option", { name: "High" }));
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Apply" }),
    );

    await waitFor(() =>
      expect(gateway.requests).toContainEqual(
        expect.objectContaining({
          path: "/api/commands/power-mode",
          body: { target: { minerIds: [expect.any(String)] }, mode: "high" },
        }),
      ),
    );
  });
});

describe("ContainerDetailPage power adjustment", () => {
  it("selects and clears every socket", async () => {
    const user = userEvent.setup();
    renderPage("container-1/power-adjustment");

    const selectAll = await screen.findByRole("button", { name: "Select All" });
    const deselectAll = screen.getByRole("button", { name: "Deselect All" });
    expect(deselectAll).toHaveProperty("disabled", true);

    await user.click(selectAll);
    expect(selectAll).toHaveProperty("disabled", true);
    expect(screen.getByText(/^\d+ sockets$/)).toBeTruthy();

    await user.click(deselectAll);
    expect(deselectAll).toHaveProperty("disabled", true);
  });

  it("names one selected socket by its position", async () => {
    const user = userEvent.setup();
    renderPage("container-1/power-adjustment");

    await user.click(await socket("1-2-3"));

    expect(await screen.findByText(/Socket 1-2-3/)).toBeTruthy();
  });
});

describe("ContainerDetailPage charts", () => {
  it("narrows the charts to one rack", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage("container-1/charts");
    await screen.findByText("Container Consumption");

    await user.click(screen.getByRole("combobox", { name: "Rack" }));
    await user.click(await screen.findByRole("option", { name: "Rack 1-2" }));

    await waitFor(() =>
      expect(
        gateway.requests.some(
          (r) => r.path === "/api/history" && r.query.get("rackId") === "container-1-rack-2",
        ),
      ).toBe(true),
    );
  });
});
