import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  apiErrorSchema,
  containerLayoutSchema,
  containersSchema,
  historySchema,
  minersPageSchema,
  siteConfigSchema,
} from "./contract";

// The plugin as the app runtime loads it: through its plugin loader with
// a frozen context carrying the config and the Kernel client, so the
// controllers' ambient `require("@tetherto/mdk-gateway/plugin")` resolves.
const load = createRequire(import.meta.url);
const pluginDir = fileURLToPath(new URL("../../plugin/", import.meta.url));
const manifest: unknown = load("../../package.json");
const appVersion =
  typeof manifest === "object" && manifest !== null && "version" in manifest
    ? String(manifest.version)
    : "";
const loaderModule: unknown = load("@tetherto/mdk-app-runtime/lib/plugin-loader");

type Handler = (req: {
  params: Record<string, string>;
  query: Record<string, unknown>;
  body?: unknown;
  headers: Record<string, string>;
}) => Promise<unknown>;
// `_handler` is the loader's own name for the bound controller.
type Plugin = { routes: Array<{ id: string; _handler: Handler }> };
type Loader = { loadPlugin: (dir: string, context: unknown) => Plugin };
const isLoader = (value: unknown): value is Loader =>
  typeof value === "object" &&
  value !== null &&
  "loadPlugin" in value &&
  typeof value.loadPlugin === "function";
if (!isLoader(loaderModule)) throw new Error("the app runtime's plugin loader is missing");
const { loadPlugin } = loaderModule;

const logger = { debug() {}, info() {}, warn() {}, error() {} };
const noopClient = {
  async listWorkers() {
    return { workers: [] };
  },
  async getCapabilities() {
    return { capabilities: { telemetry: [], commands: [] } };
  },
  async pullTelemetry() {
    return null;
  },
};

function loadApp(config: Record<string, unknown>) {
  const plugin = loadPlugin(
    pluginDir,
    Object.freeze({ config: Object.freeze(config), logger, onReady() {} }),
  );
  // oxlint-disable-next-line no-underscore-dangle
  const byId = Object.fromEntries(plugin.routes.map((r) => [r.id, r._handler]));
  const call = (id: string, req: Partial<Parameters<Handler>[0]> = {}) =>
    byId[id]!({ params: {}, query: {}, headers: {}, ...req });
  return { call };
}

const layout = {
  containers: [
    {
      id: "c1",
      name: "Container 1",
      model: "M56S",
      nominalHashrateThs: 110,
      meterDeviceId: null,
      racks: [
        {
          id: "c1-r1",
          name: "Rack 1",
          sockets: [
            { position: "1-1-1", deviceId: "wm-1" },
            { position: "1-1-2", deviceId: null },
          ],
        },
      ],
    },
  ],
};

describe("plugin on the worker site", () => {
  it("serves config and containers from the layout when the Kernel lists no devices", async () => {
    const app = loadApp({ mock: false, siteName: "Test Site", layout, mdkClient: noopClient });
    const config = siteConfigSchema.parse(await app.call("op-centre-lite.config"));
    expect(config).toMatchObject({
      siteName: "Test Site",
      commandsEnabled: true,
      downloadUrl: null,
    });
    // Read from this checkout: the version is the package's own, the bundle is
    // the one in ui/, and the app is not installed anywhere, so it says so.
    expect(config.app).toMatchObject({ version: appVersion, installedFrom: "checkout" });
    expect(config.app.bundle).toMatch(/^[0-9a-f]{8}$/);
    const { containers } = containersSchema.parse(await app.call("op-centre-lite.containers"));
    expect(containers[0]!.minerStatus).toMatchObject({ offline: 1, empty: 1 });
    expect(
      await app
        .call("op-centre-lite.container-layout", { params: { id: "nope" } })
        .catch((e: unknown) => e),
    ).toMatchObject({ statusCode: 404 });
  });

  it("serves history from the Workers' stores when the Kernel has the snapshot read", async () => {
    const ts = Math.floor(Date.now() / 300_000) * 300_000;
    const client = {
      ...noopClient,
      async listWorkers() {
        return { workers: [{ workerId: "w", state: "READY", deviceIds: ["wm-1"] }] };
      },
      async pullSnapshot() {
        return {
          devices: { "wm-1": { ts, metrics: { hashrate_rt: { points: [{ ts, value: 99 }] } } } },
          snapshotTs: ts,
        };
      },
    };
    const app = loadApp({ mock: false, layout, mdkClient: client });
    const series = historySchema.parse(
      await app.call("op-centre-lite.history", {
        query: { metric: "hashrate", interval: "5m", limit: 2 },
      }),
    );
    expect(series).toEqual({
      metric: "hashrate",
      interval: "5m",
      unit: "TH/s",
      points: [{ ts, value: 99 }],
      nominal: 110,
    });
  });

  it("serves history from its own samples when the stack has no snapshot read", async () => {
    const client = {
      ...noopClient,
      async pullSnapshot() {
        throw new Error("ERR_MDK_CLIENT_NO_SUCH_METHOD: pullSnapshot");
      },
    };
    const app = loadApp({ mock: false, layout, mdkClient: client });
    const series = historySchema.parse(
      await app.call("op-centre-lite.history", {
        query: { metric: "power", interval: "5m", limit: 2 },
      }),
    );
    expect(series).toEqual({ metric: "power", interval: "5m", unit: "W", points: [] });
  });

  it("answers 503 while the Kernel is unreachable", async () => {
    const client = {
      ...noopClient,
      async listWorkers() {
        throw new Error("ERR_MDK_CLIENT_UNAVAILABLE");
      },
    };
    const app = loadApp({ mock: false, layout, mdkClient: client });
    const error: unknown = await app.call("op-centre-lite.site-summary").catch((e: unknown) => e);
    expect(error).toMatchObject({ message: "ERR_KERNEL_UNAVAILABLE", statusCode: 503 });
    expect(
      apiErrorSchema.safeParse({
        statusCode: 503,
        error: "Service Unavailable",
        message: "ERR_KERNEL_UNAVAILABLE",
      }).success,
    ).toBe(true);
  });

  it("refuses to load with a bad layout, naming the path", () => {
    const bad = {
      containers: [
        {
          ...layout.containers[0],
          racks: [
            {
              id: "r",
              name: "R",
              sockets: [
                { position: "p", deviceId: "d" },
                { position: "p", deviceId: "d" },
              ],
            },
          ],
        },
      ],
    };
    expect(() => loadApp({ mock: false, layout: bad, mdkClient: noopClient })).toThrow(
      /ERR_LAYOUT_INVALID.*sockets\[1\]/,
    );
  });

  it("streams a miner's log archive with a safe Content-Disposition", async () => {
    const archive = Buffer.from("bytes");
    const client = {
      async listWorkers() {
        return { workers: [{ workerId: "w", state: "READY", deviceIds: ["wm-1"] }] };
      },
      async getCapabilities() {
        return {
          capabilities: {
            telemetry: [{ name: "hashrate_rt" }],
            commands: [{ name: "downloadLogs", params: [] }],
          },
        };
      },
      async pullTelemetry() {
        return null;
      },
      async sendCommand() {
        return { commandId: "c1", status: "QUEUED" };
      },
      async getCommandStatus() {
        return {
          status: "SUCCESS",
          result: {
            filename: 'evil"\r\nX-Injected: 1 ü.tgz',
            contentType: "application/gzip\r\nX: y",
            encoding: "base64",
            data: archive.toString("base64"),
          },
        };
      },
    };
    const plugin = loadApp({ mock: false, layout, mdkClient: client });
    const headers: Record<string, unknown> = {};
    const written: { body: Buffer | null } = { body: null };
    const raw = {
      writeHead(status: number, h: Record<string, unknown>) {
        headers.status = status;
        Object.assign(headers, h);
      },
      end(data: Buffer) {
        written.body = data;
      },
    };
    // A stream route's controller takes (req, raw); the loader types it as a one-argument handler.
    const handler = plugin.routes.find((r) => r.id === "op-centre-lite.miner-logs")!;
    // oxlint-disable-next-line no-underscore-dangle
    const stream: unknown = handler._handler;
    if (typeof stream !== "function") throw new Error("no handler");
    await stream({ params: { id: "wm-1" }, query: {}, headers: {}, mdk: client }, raw);
    expect(headers.status).toBe(200);
    expect(headers["content-type"]).toBe("application/gzipX: y");
    expect(String(headers["content-disposition"])).not.toMatch(/[\r\n]/);
    expect(headers["content-disposition"]).toBe(
      `attachment; filename="evil_X-Injected: 1 _.tgz"; filename*=UTF-8''${encodeURIComponent('evil"X-Injected: 1 ü.tgz')}`,
    );
    expect(written.body?.equals(archive)).toBe(true);

    function loadApp(config: Record<string, unknown>) {
      return loadPlugin(
        pluginDir,
        Object.freeze({ config: Object.freeze(config), logger, onReady() {} }),
      );
    }
  });

  it("serves the hosted demo's download link from the config", async () => {
    const app = loadApp({
      mock: false,
      layout,
      commandsEnabled: false,
      downloadUrl: "https://example.com/op-centre-lite",
      mdkClient: noopClient,
    });
    expect(siteConfigSchema.parse(await app.call("op-centre-lite.config"))).toMatchObject({
      commandsEnabled: false,
      downloadUrl: "https://example.com/op-centre-lite",
    });
  });

  it("refuses to start with a download link that is not http(s)", () => {
    expect(() =>
      loadApp({ mock: false, layout, downloadUrl: "javascript:alert(1)", mdkClient: noopClient }),
    ).toThrow(/ERR_DOWNLOAD_URL_INVALID/);
  });

  it("returns 403 on commands when they are disabled, before any Kernel call", async () => {
    let calls = 0;
    const client = {
      ...noopClient,
      async listWorkers() {
        calls += 1;
        return { workers: [] };
      },
    };
    const app = loadApp({ mock: false, layout, commandsEnabled: false, mdkClient: client });
    const error: unknown = await app
      .call("op-centre-lite.power-mode", { body: { target: { containerId: "c1" }, mode: "low" } })
      .catch((e: unknown) => e);
    expect(error).toMatchObject({ statusCode: 403, message: "ERR_COMMANDS_DISABLED" });
    expect(calls).toBe(0);
  });
});

/**
 * A generated layout lists its racks and sockets in whatever order it built
 * them in — this is the hosted demo's, read from it on 7 December 2026, with
 * "PDU 1-3" first and sockets running 1 2 3 4 6 5 7 13. Nothing about that
 * order is positional, so the app puts it back in the order a person walks it
 * in, and everything that reads the layout follows.
 */
const scrambledLayout = {
  containers: [
    {
      id: "group-1",
      name: "group-1",
      model: "MicroBT WhatsMiner M56",
      nominalHashrateThs: 212,
      meterDeviceId: null,
      racks: ["1-3", "1-1", "1-2", "1-4"].map((rack) => ({
        id: `group-1/${rack}`,
        name: `PDU ${rack}`,
        sockets: ["1", "2", "3", "4", "6", "5", "7", "13", "8", "14", "12", "9"].map(
          (position) => ({ position, deviceId: `${rack}-${position}` }),
        ),
      })),
    },
  ],
};

describe("a layout whose racks and sockets are out of order", () => {
  const app = loadApp({ mock: false, layout: scrambledLayout, mdkClient: noopClient });

  it("lists the racks in natural order, numbers counting as numbers", async () => {
    const { containers } = containersSchema.parse(await app.call("op-centre-lite.containers"));

    expect(containers[0]?.racks.map((rack) => rack.name)).toEqual([
      "PDU 1-1",
      "PDU 1-2",
      "PDU 1-3",
      "PDU 1-4",
    ]);
  });

  it("lists each rack's sockets in position order", async () => {
    const layoutBody = containerLayoutSchema.parse(
      await app.call("op-centre-lite.container-layout", { params: { id: "group-1" } }),
    );

    expect(layoutBody.racks[0]?.sockets.map((socket) => socket.position)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "12",
      "13",
      "14",
    ]);
  });

  it("answers miners in the same physical order: rack, then socket", async () => {
    const page = minersPageSchema.parse(
      await app.call("op-centre-lite.miners", { query: { page: 1, pageSize: 14 } }),
    );

    expect(page.total).toBe(48);
    expect(page.items.map((miner) => [miner.rackId, miner.position])).toEqual([
      ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "12", "13", "14"].map((position) => [
        "group-1/1-1",
        position,
      ]),
      ["group-1/1-2", "1"],
      ["group-1/1-2", "2"],
    ]);
  });

  it("sorts by position across every page, not within the page", async () => {
    const lastPage = minersPageSchema.parse(
      await app.call("op-centre-lite.miners", {
        query: { sort: "position", direction: "desc", page: 1, pageSize: 2 },
      }),
    );

    // The site's last socket, not the last of the first two rows.
    expect(lastPage.items.map((miner) => [miner.rackId, miner.position])).toEqual([
      ["group-1/1-4", "14"],
      ["group-1/1-4", "13"],
    ]);
  });
});
