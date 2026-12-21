// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { recordDownloads } from "../../test-utils/downloads";
import { createFakeGateway, type FakeGateway } from "../../test-utils/fake-gateway";
import { renderWithApp } from "../../test-utils/render";
import { ExplorerPage } from "./explorer-page";

const Location = () => {
  const { pathname, search } = useLocation();
  return <output aria-label="location">{`${pathname}${search}`}</output>;
};

const renderPage = (gateway: FakeGateway = createFakeGateway(), search = "") =>
  renderWithApp(
    <>
      <ExplorerPage />
      <Location />
    </>,
    { gateway, initialPath: `/app/test/explorer${search}` },
  );

const location = () => screen.getByRole("status", { name: "location" }).textContent;
const total = () => screen.getByText(/^Showing /).textContent;

const exportAs = async (user: ReturnType<typeof userEvent.setup>, format: RegExp) => {
  await user.click(screen.getByRole("button", { name: "Export" }));
  await user.click(await screen.findByRole("menuitem", { name: format }));
};

describe("ExplorerPage racks", () => {
  it("pages through every rack of the site", async () => {
    const user = userEvent.setup();
    renderPage();

    expect(await screen.findByText("Rack 1-1")).toBeTruthy();
    expect(total()).toBe("Showing 1-10 of 16");
    await user.click(screen.getByRole("button", { name: "Page 2" }));

    expect(total()).toBe("Showing 11-16 of 16");
    expect(screen.getByText("Rack 4-4")).toBeTruthy();
    expect(screen.queryByText("Rack 1-1")).toBeNull();
  });

  it("filters by search and by container", async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText("Rack 1-1");

    await user.type(screen.getByRole("textbox", { name: "Search" }), "rack 2-");
    await waitFor(() => expect(total()).toBe("Showing 1-4 of 4"));

    await user.clear(screen.getByRole("textbox", { name: "Search" }));
    await user.click(screen.getByRole("combobox", { name: "Container" }));
    await user.click(await screen.findByRole("option", { name: "Container 3" }));
    await waitFor(() => expect(total()).toBe("Showing 1-4 of 4"));
    expect(screen.getByText("Rack 3-1")).toBeTruthy();

    await user.click(screen.getByRole("combobox", { name: "Container" }));
    await user.click(await screen.findByRole("option", { name: "All containers" }));
    await waitFor(() => expect(total()).toBe("Showing 1-10 of 16"));
  });

  it("sorts every rack, not just the page on screen", async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText("Rack 1-1");

    await user.click(screen.getByRole("columnheader", { name: /Rack/ }));
    await user.click(screen.getByRole("columnheader", { name: /Rack/ }));

    const [first] = screen.getAllByRole("button", { name: /^Rack \d-\d/ });
    expect(first?.textContent).toContain("Rack 4-4");
  });

  it("opens the rack's container", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(await screen.findByText("Rack 2-3"));

    expect(location()).toBe("/app/test/explorer/containers/container-2");
  });

  it("exports the filtered racks as CSV and JSON", async () => {
    const user = userEvent.setup();
    const saved = recordDownloads();
    renderPage();
    await screen.findByText("Rack 1-1");
    await user.type(screen.getByRole("textbox", { name: "Search" }), "rack 1-");

    await exportAs(user, /CSV/);
    await exportAs(user, /JSON/);

    await waitFor(() =>
      expect(saved.map((file) => file.name)).toEqual(["racks.csv", "racks.json"]),
    );
    const [csv, json] = saved;
    const csvLines = (await csv?.blob.text())?.trim().split("\n") ?? [];
    expect(csvLines).toHaveLength(5);
    const records: unknown = JSON.parse((await json?.blob.text()) ?? "null");
    expect(Array.isArray(records) && records.length).toBe(4);
  });

  it("shows the error when the containers fail to load", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/containers", 500);
    renderPage(gateway);

    expect(await screen.findByText("Could not load the containers")).toBeTruthy();
  });
});

describe("ExplorerPage miners", () => {
  it("opens the tab the URL names and keeps the switch in the URL", async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText("Rack 1-1");

    await user.click(screen.getByRole("tab", { name: "Miners" }));

    expect(location()).toBe("/app/test/explorer?tab=miners");
    expect(await screen.findByText("Showing 1-10 of 288")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Search" }).getAttribute("placeholder")).toBe(
      "Search serials, IPs, positions",
    );
  });

  it("asks the route for the page, the search, the container and the order", async () => {
    const user = userEvent.setup();
    const { gateway } = renderPage(createFakeGateway(), "?tab=miners");
    await screen.findByText("Showing 1-10 of 288");

    await user.click(screen.getByRole("button", { name: "Next page" }));
    await waitFor(() => expect(total()).toBe("Showing 11-20 of 288"));

    await user.click(screen.getByRole("combobox", { name: "Container" }));
    await user.click(await screen.findByRole("option", { name: "Container 2" }));
    await waitFor(() => expect(total()).toBe("Showing 1-10 of 72"));

    await user.click(screen.getByRole("columnheader", { name: /Hash rate/ }));
    await waitFor(() =>
      expect(
        gateway.requests.some((r) => r.path === "/api/miners" && r.query.get("sort") !== null),
      ).toBe(true),
    );

    await user.type(screen.getByRole("textbox", { name: "Search" }), "HT00201001");
    await waitFor(() => expect(total()).toBe("Showing 1-1 of 1"));
    const minerReads = gateway.requests.filter((r) => r.path === "/api/miners");
    const last = minerReads[minerReads.length - 1];
    expect(last?.query.get("containerId")).toBe("container-2");
    expect(last?.query.get("search")).toBe("HT00201001");
  });

  it("exports every miner the filter matches", async () => {
    const user = userEvent.setup();
    const saved = recordDownloads();
    renderPage(createFakeGateway(), "?tab=miners");
    await screen.findByText("Showing 1-10 of 288");
    await user.click(screen.getByRole("combobox", { name: "Container" }));
    await user.click(await screen.findByRole("option", { name: "Container 4" }));
    await waitFor(() => expect(total()).toBe("Showing 1-10 of 72"));

    await exportAs(user, /CSV/);

    await waitFor(() => expect(saved.map((file) => file.name)).toEqual(["miners.csv"]));
    const lines = (await saved[0]?.blob.text())?.trim().split("\n") ?? [];
    expect(lines).toHaveLength(73);
  });

  it("reports a failed export", async () => {
    const user = userEvent.setup();
    recordDownloads();
    const { gateway } = renderPage(createFakeGateway(), "?tab=miners");
    await screen.findByText("Showing 1-10 of 288");
    gateway.fail("/api/miners", 500);

    await exportAs(user, /JSON/);

    expect(await screen.findByText("Export failed")).toBeTruthy();
    expect(screen.getByText("Could not export the miners. Try again.")).toBeTruthy();
  });

  it("shows the error when the miners fail to load", async () => {
    const gateway = createFakeGateway();
    gateway.fail("/api/miners", 503);
    renderPage(gateway, "?tab=miners");

    expect(await screen.findByText("Could not load the miners")).toBeTruthy();
  });

  it("opens a miner's container", async () => {
    const user = userEvent.setup();
    renderPage(createFakeGateway(), "?tab=miners");
    await screen.findByText("Showing 1-10 of 288");

    const [first] = screen.getAllByRole("button", { name: /^HT\d+/ });
    if (first === undefined) throw new Error("no miner rows");
    await user.click(first);

    expect(location()).toMatch(/^\/app\/test\/explorer\/containers\/container-\d$/);
  });
});
