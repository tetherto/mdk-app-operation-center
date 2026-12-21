import { describe, expect, it } from "vitest";

import type { PowerMeter, PowerMeters } from "../../api/contract";
import {
  METERING_KINDS,
  SERIES_COLOR_COUNT,
  SITE_TOTAL_ROW_ID,
  siteHeadlineOf,
  toSiteEfficiencyView,
  toSitePowerTotals,
  UNMETERED_SLICE_ID,
} from "./site-efficiency-shape";

const createMeter = (overrides: Partial<PowerMeter> = {}): PowerMeter => ({
  id: "meter-1",
  name: "PM-01",
  containerId: "container-1",
  powerW: 60_000,
  hashrateThs: 2_000,
  miners: 18,
  ...overrides,
});

const createMeters = (overrides: Partial<PowerMeters> = {}): PowerMeters => ({
  siteMeter: null,
  siteMeterPowerW: 120_000,
  minersPowerW: 110_000,
  hashrateThs: 4_000,
  meters: [
    createMeter(),
    createMeter({ id: "meter-2", name: "PM-02", containerId: "container-2" }),
  ],
  ...overrides,
});

/** The same body with its total measured by a site meter, as a layout that names one gives it. */
const withSiteMeter = (body: PowerMeters): PowerMeters => ({
  ...body,
  siteMeter: { id: "site-meter", powerW: body.siteMeterPowerW, online: true },
});

const NAMES = new Map([["container-1", "Container 1"]]);

describe("toSitePowerTotals", () => {
  it("keeps the site's own total apart from the miners' own power", () => {
    const totals = toSitePowerTotals(withSiteMeter(createMeters()));

    expect(totals.totalPowerMw).toBe(0.12);
    expect(totals.minersPowerMw).toBe(0.11);
    expect(totals.siteEfficiencyWPerThs).toBe(30);
    expect(totals.minersEfficiencyWPerThs).toBe(27.5);
  });

  it("leaves efficiency undefined without hashrate", () => {
    const totals = toSitePowerTotals(withSiteMeter(createMeters({ hashrateThs: 0 })));

    expect(totals.siteEfficiencyWPerThs).toBeUndefined();
    expect(totals.minersEfficiencyWPerThs).toBeUndefined();
  });

  it("reports the miners' power even where nothing measures the site", () => {
    const totals = toSitePowerTotals(createMeters({ siteMeterPowerW: 0, meters: [] }));

    expect(totals.totalPowerMw).toBeUndefined();
    expect(totals.minersPowerMw).toBe(0.11);
  });
});

describe("siteHeadlineOf", () => {
  it("is the site's own total wherever something measures it", () => {
    const headline = siteHeadlineOf(toSitePowerTotals(withSiteMeter(createMeters())));

    expect(headline).toEqual({ consumptionMw: 0.12, efficiencyWPerThs: 30 });
  });

  it("falls back to the miners' own power when the layout maps no meter", () => {
    // Nothing measures the whole site, so the miners' sum is the closest the
    // header has to the figure its "Consumption" names.
    const headline = siteHeadlineOf(
      toSitePowerTotals(createMeters({ siteMeterPowerW: 0, meters: [] })),
    );

    expect(headline).toEqual({ consumptionMw: 0.11, efficiencyWPerThs: 27.5 });
  });

  it("shows no figure while a mapped site meter reports nothing", () => {
    // The miners' power is a different quantity: putting it under the same word
    // is the confusion this split exists to avoid.
    const headline = siteHeadlineOf(
      toSitePowerTotals(
        createMeters({
          siteMeter: { id: "site-meter", powerW: 0, online: false },
          siteMeterPowerW: 0,
          meters: [],
        }),
      ),
    );

    expect(headline).toEqual({ consumptionMw: undefined, efficiencyWPerThs: undefined });
  });

  it("keeps a reporting meter's zero, which is a reading", () => {
    const headline = siteHeadlineOf(
      toSitePowerTotals(
        createMeters({
          siteMeter: { id: "site-meter", powerW: 0, online: true },
          siteMeterPowerW: 0,
          meters: [],
        }),
      ),
    );

    expect(headline).toEqual({ consumptionMw: 0, efficiencyWPerThs: 0 });
  });
});

describe("toSiteEfficiencyView", () => {
  it("carries the site totals the header shows", () => {
    const body = withSiteMeter(createMeters());
    const view = toSiteEfficiencyView(body, NAMES);

    expect(view).toMatchObject(toSitePowerTotals(body));
  });

  it("shapes one card per meter, naming its container or falling back to the id", () => {
    const { meters } = toSiteEfficiencyView(createMeters(), NAMES);

    expect(meters.map((meter) => meter.containerName)).toEqual(["Container 1", "container-2"]);
    expect(meters[0]).toMatchObject({
      powerKw: 60,
      hashratePhs: 2,
      miners: 18,
      efficiencyWPerThs: 30,
      colorIndex: 0,
    });
    expect(meters[1]?.colorIndex).toBe(1);
  });

  it("names each meter's container on its slice, for the table's source column", () => {
    const { breakdown } = toSiteEfficiencyView(createMeters(), NAMES);

    expect(breakdown.map((slice) => slice.containerName)).toEqual(["Container 1", "container-2"]);
  });

  it("splits the total between the meters when they cover it all", () => {
    const { breakdown } = toSiteEfficiencyView(createMeters(), NAMES);

    expect(breakdown.map((slice) => [slice.name, slice.sharePct])).toEqual([
      ["PM-01", 50],
      ["PM-02", 50],
    ]);
  });

  it("adds what no meter measures as its own slice", () => {
    const { breakdown } = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: 150_000 })),
      NAMES,
    );

    expect(breakdown.at(-1)).toEqual({
      id: UNMETERED_SLICE_ID,
      name: "Not metered",
      containerName: undefined,
      powerKw: 30,
      sharePct: 20,
      colorIndex: undefined,
    });
    expect(breakdown.reduce((sum, slice) => sum + slice.sharePct, 0)).toBeCloseTo(100);
  });

  it("keeps shares at or below 100% when the meters add up to more than the site meter", () => {
    const { breakdown } = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: 100_000 })),
      NAMES,
    );

    expect(breakdown.map((slice) => slice.sharePct)).toEqual([50, 50]);
    expect(breakdown.some((slice) => slice.id === UNMETERED_SLICE_ID)).toBe(false);
  });

  it("cycles the meter colours", () => {
    const meters = Array.from({ length: SERIES_COLOR_COUNT + 1 }, (_, i) =>
      createMeter({ id: `meter-${i}`, powerW: 1 }),
    );
    const { breakdown } = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: meters.length, meters })),
      NAMES,
    );

    expect(breakdown.at(-1)?.colorIndex).toBe(0);
  });

  it("lists the site meter's total first in the table, then each meter as meter · container", () => {
    const { breakdownRows } = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: 150_000 })),
      NAMES,
    );

    expect(breakdownRows).toEqual([
      {
        id: SITE_TOTAL_ROW_ID,
        source: "Site meter (total)",
        powerKw: 150,
        sharePct: 100,
        series: "total",
      },
      { id: "meter-1", source: "PM-01 · Container 1", powerKw: 60, sharePct: 40, series: "0" },
      { id: "meter-2", source: "PM-02 · container-2", powerKw: 60, sharePct: 40, series: "1" },
      { id: UNMETERED_SLICE_ID, source: "Not metered", powerKw: 30, sharePct: 20, series: "rest" },
    ]);
  });

  it("puts the site meter on the slices' share base, so a lagging meter shows below 100%", () => {
    const { breakdownRows } = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: 100_000 })),
      NAMES,
    );

    expect(breakdownRows.map((row) => [row.powerKw, row.sharePct])).toEqual([
      [100, (100 / 120) * 100],
      [60, 50],
      [60, 50],
    ]);
  });

  it("gives every slice a zero share when the site draws nothing", () => {
    const view = toSiteEfficiencyView(
      withSiteMeter(createMeters({ siteMeterPowerW: 0, meters: [createMeter({ powerW: 0 })] })),
      NAMES,
    );

    expect(view.breakdown.map((slice) => slice.sharePct)).toEqual([0]);
  });

  it("takes the total from the container meters when the layout names no site meter", () => {
    const view = toSiteEfficiencyView(createMeters(), NAMES);

    expect(view.metering).toEqual({ kind: METERING_KINDS.CONTAINER_METERS });
    expect(view.totalPowerMw).toBe(0.12);
    expect(view.breakdownRows[0]).toMatchObject({ id: SITE_TOTAL_ROW_ID, source: "Site total" });
  });

  it("has no site total when the layout maps no meter at all", () => {
    const view = toSiteEfficiencyView(createMeters({ siteMeterPowerW: 0, meters: [] }), NAMES);

    expect(view.metering).toEqual({ kind: METERING_KINDS.NONE });
    expect(view.totalPowerMw).toBeUndefined();
    expect(view.siteEfficiencyWPerThs).toBeUndefined();
    expect(view.minersEfficiencyWPerThs).toBe(27.5);
  });

  it("has no site total while the site meter reports nothing", () => {
    const view = toSiteEfficiencyView(
      createMeters({
        siteMeter: { id: "site-meter", powerW: 0, online: false },
        siteMeterPowerW: 0,
        meters: [],
      }),
      NAMES,
    );

    expect(view.metering).toEqual({
      kind: METERING_KINDS.SITE_METER,
      meterId: "site-meter",
      reporting: false,
    });
    expect(view.totalPowerMw).toBeUndefined();
    expect(view.siteEfficiencyWPerThs).toBeUndefined();
  });

  it("empties the total row too while the site meter reports nothing, and shares the meters' sum", () => {
    const view = toSiteEfficiencyView(
      createMeters({
        siteMeter: { id: "site-meter", powerW: 0, online: false },
        siteMeterPowerW: 0,
      }),
      NAMES,
    );

    // The row must not say the site drew 0 kW while its containers draw 120.
    expect(view.breakdownRows[0]).toEqual({
      id: SITE_TOTAL_ROW_ID,
      source: "Site meter (total)",
      powerKw: undefined,
      sharePct: undefined,
      series: "total",
    });
    // The meters still add up, against their own sum rather than the missing total.
    expect(view.breakdownRows.slice(1).map((row) => [row.powerKw, row.sharePct])).toEqual([
      [60, 50],
      [60, 50],
    ]);
  });

  it("keeps a reporting site meter's zero, which is a reading", () => {
    const view = toSiteEfficiencyView(
      createMeters({
        siteMeter: { id: "site-meter", powerW: 0, online: true },
        siteMeterPowerW: 0,
        meters: [],
      }),
      NAMES,
    );

    expect(view.metering).toEqual({
      kind: METERING_KINDS.SITE_METER,
      meterId: "site-meter",
      reporting: true,
    });
    expect(view.totalPowerMw).toBe(0);
    expect(view.siteEfficiencyWPerThs).toBe(0);
  });
});
