// @vitest-environment jsdom
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { createFakeGateway, type FakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { SiteOverviewPage } from "./site-overview-page";

const Location = () => <output aria-label="location">{useLocation().pathname}</output>;

const renderPage = (gateway: FakeGateway = createFakeGateway()) =>
  renderWithApp(
    <>
      <SiteOverviewPage />
      <Location />
    </>,
    { gateway, initialPath: "/app/test/site-overview" },
  );

const location = () => screen.getByRole("status", { name: "location" }).textContent;

const enabledTrigger = async (name: string) => {
  const trigger = await screen.findByRole("combobox", { name });
  await waitFor(() => expect(trigger).toHaveProperty("disabled", false));
  return trigger;
};

describe("SiteOverviewPage", () => {
  it("counts the containers and miners of the mock site", async () => {
    renderPage();

    expect(await screen.findByText("4 containers · 288 miners")).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /^Container \d$/ })).toHaveLength(4);
    expect(screen.getAllByRole("row").length).toBeGreaterThan(4);
  });

  it("opens a container's page from its title", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(await screen.findByRole("link", { name: "Container 2" }));

    expect(location()).toBe("/app/test/explorer/containers/container-2");
  });

  it("sends a confirmed power mode to the container and refetches", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage();

    await user.click(await enabledTrigger("Set power mode of Container 1"));
    await user.click(await screen.findByRole("option", { name: "Low" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(dialog.textContent).toContain("Set Container 1 to Low?");
    const containerReads = gateway.requests.filter((r) => r.path === "/api/containers").length;
    await user.click(within(dialog).getByRole("button", { name: "Apply" }));

    await waitFor(() =>
      expect(gateway.requests).toContainEqual(
        expect.objectContaining({
          method: "POST",
          path: "/api/commands/power-mode",
          body: { target: { containerId: "container-1" }, mode: "low" },
        }),
      ),
    );
    await waitFor(() =>
      expect(gateway.requests.filter((r) => r.path === "/api/containers").length).toBeGreaterThan(
        containerReads,
      ),
    );
  });

  it("sends nothing when the confirmation is cancelled", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage();

    await user.click(await enabledTrigger("Set power mode of Container 1"));
    await user.click(await screen.findByRole("option", { name: "High" }));
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Cancel" }),
    );

    expect(gateway.requests.some((r) => r.method === "POST")).toBe(false);
    expect(location()).toBe("/app/test/site-overview");
  });

  it("posts a power percentage to the percentage route", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage();

    await user.click(await enabledTrigger("Set power percentage of Container 3"));
    const [option] = await screen.findAllByRole("option");
    if (option === undefined) throw new Error("no percentage options");
    await user.click(option);
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Apply" }),
    );

    await waitFor(() =>
      expect(gateway.requests).toContainEqual(
        expect.objectContaining({
          method: "POST",
          path: "/api/commands/power-pct",
          body: expect.objectContaining({ target: { containerId: "container-3" } }),
        }),
      ),
    );
  });

  it("survives a refused command", async () => {
    const user = userEvent.setup();
    const gateway = createFakeGateway();
    gateway.fail("/api/commands/power-mode", 503, "ERR_WORKER_UNAVAILABLE");
    renderPage(gateway);

    await user.click(await enabledTrigger("Set power mode of Container 1"));
    await user.click(await screen.findByRole("option", { name: "Sleep" }));
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Apply" }),
    );

    await waitFor(() =>
      expect(gateway.requests.some((r) => r.path === "/api/commands/power-mode")).toBe(true),
    );
    expect(await screen.findByText("4 containers · 288 miners")).toBeTruthy();
  });

  it("disables commands and shows the notice on the hosted demo", async () => {
    renderPage(
      createFakeGateway({ commandsEnabled: false, downloadUrl: "https://example.com/app" }),
    );

    expect(await screen.findByText(/can't send commands to miners/)).toBeTruthy();
    const download = await screen.findByRole("link", { name: "Download the App" });
    expect(download.getAttribute("href")).toBe("https://example.com/app");
    const trigger = await screen.findByRole("combobox", { name: "Set power mode of Container 1" });
    expect(trigger).toHaveProperty("disabled", true);
  });

  it("shows the error when the containers fail to load", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/containers", 501);
    renderPage(gateway);

    expect(await screen.findByText("Could not load the containers")).toBeTruthy();
    expect(
      screen.getByText("This site does not offer /apps/test/api/containers (HTTP 501)."),
    ).toBeTruthy();
  });
});
