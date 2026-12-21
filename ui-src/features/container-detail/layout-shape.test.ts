import { MdkFetchError } from "@tetherto/mdk-ui-foundation";
import { describe, expect, it } from "vitest";

import type { ContainerLayout, Miner } from "../../api/contract";
import { VIEW_STATUS } from "../../lib/view-status";
import {
  isUnknownContainer,
  LAYOUT_NOT_FOUND,
  toContainerLayoutView,
  toLayoutView,
} from "./layout-shape";

const createMiner = (overrides: Partial<Miner> = {}): Miner => ({
  id: "miner-1-1-1",
  serial: "WM1101",
  ip: "10.1.1.21",
  containerId: "container-1",
  rackId: "container-1-rack-1",
  position: "1-1-1",
  status: "normal",
  powerMode: "normal",
  powerPct: 80,
  supportedPowerModes: ["sleep", "low", "normal", "high"],
  hashrateThs: 101.84,
  powerW: 3247.6,
  frequencyMhz: 785,
  inletTempC: 34.83,
  envTempC: null,
  chipTempC: 92.9,
  uptimeS: 1175,
  lastUpdate: 0,
  ...overrides,
});

const createLayout = (): ContainerLayout => ({
  container: {
    id: "container-1",
    name: "Container 1",
    model: "MicroBT WhatsMiner M56S",
    hashrateThs: 2000,
    powerW: 60_000,
  },
  racks: [
    {
      id: "container-1-rack-1",
      name: "Rack 1",
      sockets: [
        { position: "1-1-1", miner: createMiner(), currentA: 10.1, enabled: true },
        {
          position: "1-1-2",
          miner: createMiner({ id: "miner-1-1-2", status: "error" }),
          currentA: 0,
          enabled: false,
        },
      ],
    },
    {
      id: "container-1-rack-2",
      name: "Rack 2",
      sockets: [
        { position: "1-2-9", miner: null, currentA: 0, enabled: true },
        {
          position: "1-2-10",
          miner: createMiner({ id: "miner-1-2-10", status: "sleep" }),
          currentA: null,
          enabled: null,
        },
      ],
    },
  ],
});

describe("toLayoutView", () => {
  it("shapes the container's totals in display units, with its miner count", () => {
    const { container } = toLayoutView(createLayout());

    expect(container).toMatchObject({
      name: "Container 1",
      hashratePhs: 2,
      powerKw: 60,
      minerCount: 3,
    });
    expect(container.efficiencyWPerThs).toBe(30);
  });

  it("gives a socket its miner's state and the PDU's power and current, never guessed", () => {
    const { racks } = toLayoutView(createLayout());

    expect(
      racks.flatMap((rack) =>
        rack.sockets.map(({ state, power, currentA }) => `${state}/${power}/${currentA}`),
      ),
    ).toEqual([
      "normal/on/10.1",
      // The miner still draws power, but the PDU says the socket is off.
      "mining-error/off/0",
      // Empty, but powered.
      "empty/on/0",
      // No PDU reading: unknown, though the miner draws power.
      "sleep/unknown/null",
    ]);
  });
});

describe("toContainerLayoutView", () => {
  const layout = toLayoutView(createLayout());
  const url = "/apps/op-centre-lite/api/containers/container-1/layout";

  it("shows the layout, even when a background refetch failed", () => {
    expect(toContainerLayoutView(layout, new Error("boom"), url)).toEqual({
      status: VIEW_STATUS.READY,
      layout,
    });
  });

  it("calls a 404 an unknown container", () => {
    expect(toContainerLayoutView(undefined, new MdkFetchError(404, "Not Found"), url)).toEqual({
      status: LAYOUT_NOT_FOUND,
    });
  });

  it("reports any other failure with its reason", () => {
    expect(toContainerLayoutView(undefined, new Error("boom"), url)).toEqual({
      status: VIEW_STATUS.ERROR,
      message: "boom",
    });
  });

  it("is loading without a layout or an error", () => {
    expect(toContainerLayoutView(undefined, null, url)).toEqual({ status: VIEW_STATUS.LOADING });
  });
});

describe("isUnknownContainer", () => {
  it("is true for a 404 only", () => {
    expect(isUnknownContainer(new MdkFetchError(404, "Not Found"))).toBe(true);
    expect(isUnknownContainer(new MdkFetchError(500, "Server Error"))).toBe(false);
    expect(isUnknownContainer(new Error("boom"))).toBe(false);
  });
});
