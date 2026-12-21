import { thsToPhs, toEfficiencyWPerThs, wToKw, wToMw } from "@tetherto/mdk-react-devkit";
import type { PowerMeters } from "../../api/contract";

/** The meters cycle through this many colours (styles.css), one per meter. */
export const SERIES_COLOR_COUNT = 6;

export type MeterCard = {
  id: string;
  name: string;
  containerName: string;
  /** Index into the meter colours: the card's swatch matches its breakdown slice. */
  colorIndex: number;
  /** W per TH/s; undefined while its miners have no hashrate. */
  efficiencyWPerThs: number | undefined;
  powerKw: number;
  hashratePhs: number;
  miners: number;
};

/** One slice of the consumption breakdown: a meter, or what no meter measures. */
export type BreakdownSlice = {
  id: string;
  name: string;
  /** The container the meter measures; undefined for the unmetered rest. */
  containerName: string | undefined;
  powerKw: number;
  /** Share of the site's total consumption, 0 to 100. */
  sharePct: number;
  /** Index into the breakdown colours; undefined for the unmetered rest. */
  colorIndex: number | undefined;
};

/** A row of the breakdown table: the site meter's total first, then each slice. */
export type BreakdownRow = {
  id: string;
  /** "meter · container", or the slice's own name when it measures no container. */
  source: string;
  /** Undefined on the total row when nothing measured it, as the tiles show it. */
  powerKw: number | undefined;
  sharePct: number | undefined;
  /** The swatch colour: a meter's index, the unmetered rest, or the site total. */
  series: string;
};

export const SITE_TOTAL_ROW_ID = "site-total";

/** What can be measuring the site's total, in the order the layout gives them. */
export const METERING_KINDS = {
  /** The layout names a `siteMeterDeviceId`: one meter reads the whole site. */
  SITE_METER: "site-meter",
  /** No site meter, so the total is the container meters' own sum. */
  CONTAINER_METERS: "container-meters",
  /** The layout maps no meter at all: nothing measures the site. */
  NONE: "none",
} as const;

export type MeteringKind = (typeof METERING_KINDS)[keyof typeof METERING_KINDS];

/**
 * What the site's total consumption comes from. A site without a site meter
 * has no figure for what the containers do not draw (cooling, pumps), and a
 * site with no meters at all has none for its consumption at all: the page
 * says so instead of showing the 0 W those readings default to.
 */
export type SiteMetering =
  | { kind: typeof METERING_KINDS.SITE_METER; meterId: string; reporting: boolean }
  | { kind: typeof METERING_KINDS.CONTAINER_METERS }
  | { kind: typeof METERING_KINDS.NONE };

/**
 * The site's two power figures and where each comes from. The whole site and
 * the miners inside it are different quantities — on a metered site the first
 * is around twice the second, since it carries the cooling — so every screen
 * takes both from here and names them apart: "site" for the meter's total,
 * "miners" for the sum of their own readings.
 */
export type SitePowerTotals = {
  /**
   * Site meter total per TH/s: everything the site draws, cooling included.
   * Undefined without a site total to divide (see `metering`) or hashrate.
   */
  siteEfficiencyWPerThs: number | undefined;
  /** The miners' own power per TH/s. */
  minersEfficiencyWPerThs: number | undefined;
  /** Undefined when nothing measures the site's total (see `metering`). */
  totalPowerMw: number | undefined;
  /** The miners' own power; always a reading, since every miner reports one. */
  minersPowerMw: number;
  /** Where the site's total comes from, and what to say when there is none. */
  metering: SiteMetering;
};

export type SiteEfficiencyView = SitePowerTotals & {
  meters: MeterCard[];
  breakdown: BreakdownSlice[];
  /** The breakdown table: the site meter's total, then each slice. */
  breakdownRows: BreakdownRow[];
};

export const UNMETERED_SLICE_ID = "unmetered";

const shareOf = (powerW: number, totalW: number): number =>
  totalW > 0 ? (powerW / totalW) * 100 : 0;

const sourceOf = (slice: BreakdownSlice): string =>
  slice.containerName === undefined ? slice.name : `${slice.name} · ${slice.containerName}`;

/**
 * Whether anything actually measured the site's total: a site meter that
 * reported nothing has not, and neither has a layout that maps no meter at
 * all. Both arrive as 0 W, which is not a reading.
 */
const isMeasured = (metering: SiteMetering): boolean =>
  metering.kind === METERING_KINDS.SITE_METER
    ? metering.reporting
    : metering.kind !== METERING_KINDS.NONE;

/**
 * The breakdown table's rows. The site meter's own share is of the same base as
 * the slices', so the column stays consistent: 100% normally, and below it when
 * the meters add up to more than a lagging site meter.
 */
const toBreakdownRows = (
  slices: BreakdownSlice[],
  siteMeterW: number,
  shareBaseW: number,
  metering: SiteMetering,
): BreakdownRow[] => [
  {
    id: SITE_TOTAL_ROW_ID,
    // Without a site meter the total is the container meters' own sum, so the
    // row must not claim a meter measured it.
    source: metering.kind === METERING_KINDS.SITE_METER ? "Site meter (total)" : "Site total",
    // A silent site meter's 0 W is not a reading: the row leaves both columns
    // empty, as the tiles above it do, rather than reporting 0 kW at 0%. Its
    // slices still add up, since their shares are of the meters' own sum.
    powerKw: isMeasured(metering) ? wToKw(siteMeterW) : undefined,
    sharePct: isMeasured(metering) ? shareOf(siteMeterW, shareBaseW) : undefined,
    series: "total",
  },
  ...slices.map((slice) => ({
    id: slice.id,
    source: sourceOf(slice),
    powerKw: slice.powerKw,
    sharePct: slice.sharePct,
    series: String(slice.colorIndex ?? "rest"),
  })),
];

/** What measures the site's total, from the meters the layout maps. */
const meteringOf = (data: PowerMeters): SiteMetering => {
  if (data.siteMeter !== null) {
    return {
      kind: METERING_KINDS.SITE_METER,
      meterId: data.siteMeter.id,
      reporting: data.siteMeter.online,
    };
  }
  if (data.meters.length > 0) return { kind: METERING_KINDS.CONTAINER_METERS };
  return { kind: METERING_KINDS.NONE };
};

/**
 * The site's headline power from `GET /api/power-meters`, for every screen that
 * shows one of these numbers. A total nothing measured is left undefined rather
 * than reported as 0: a site whose layout maps no meter, and a site meter that
 * reported nothing, both arrive here as 0 W, and a screen would otherwise show
 * "0.000 MW" and "0.00 W/TH/s" as if the site drew nothing.
 */
export const toSitePowerTotals = (data: PowerMeters): SitePowerTotals => {
  const metering = meteringOf(data);
  const measured = isMeasured(metering);
  return {
    siteEfficiencyWPerThs: measured
      ? toEfficiencyWPerThs(data.siteMeterPowerW, data.hashrateThs)
      : undefined,
    minersEfficiencyWPerThs: toEfficiencyWPerThs(data.minersPowerW, data.hashrateThs),
    totalPowerMw: measured ? wToMw(data.siteMeterPowerW) : undefined,
    minersPowerMw: wToMw(data.minersPowerW),
    metering,
  };
};

/**
 * What goes under the header's bare "Consumption" and "Efficiency": the whole
 * site. A site whose layout maps no meter has nothing measuring its total, and
 * the miners' own sum is then the closest the app has to it — the words stay
 * true, and Site Efficiency is where the two are spelled out side by side. A
 * mapped meter that reported nothing is a different case: there the header
 * shows no figure rather than quietly swapping in another quantity.
 */
export const siteHeadlineOf = (
  totals: SitePowerTotals,
): { consumptionMw: number | undefined; efficiencyWPerThs: number | undefined } =>
  totals.metering.kind === METERING_KINDS.NONE
    ? { consumptionMw: totals.minersPowerMw, efficiencyWPerThs: totals.minersEfficiencyWPerThs }
    : { consumptionMw: totals.totalPowerMw, efficiencyWPerThs: totals.siteEfficiencyWPerThs };

/**
 * Shapes `GET /api/power-meters` for the Site Efficiency page. Shares are of
 * the site meter total; what the container meters do not cover shows as its
 * own "Not metered" slice, so the slices always add up to the total. The
 * readings are taken apart, so the meters can add up to more than a lagging
 * site meter: then the shares are of the meters' sum, so they never pass 100%.
 *
 * The headline figures come from `toSitePowerTotals`, the same ones the header
 * stats show.
 */
export const toSiteEfficiencyView = (
  data: PowerMeters,
  containerNames: ReadonlyMap<string, string>,
): SiteEfficiencyView => {
  const totals = toSitePowerTotals(data);
  const { metering } = totals;
  const totalW = data.siteMeterPowerW;
  const meteredW = data.meters.reduce((sum, meter) => sum + meter.powerW, 0);
  const unmeteredW = totalW - meteredW;
  const shareBaseW = Math.max(totalW, meteredW);

  const containerNameOf = (containerId: string) => containerNames.get(containerId) ?? containerId;

  const breakdown: BreakdownSlice[] = data.meters.map((meter, index) => ({
    id: meter.id,
    name: meter.name,
    containerName: containerNameOf(meter.containerId),
    powerKw: wToKw(meter.powerW),
    sharePct: shareOf(meter.powerW, shareBaseW),
    colorIndex: index % SERIES_COLOR_COUNT,
  }));
  if (unmeteredW > 0) {
    breakdown.push({
      id: UNMETERED_SLICE_ID,
      name: "Not metered",
      containerName: undefined,
      powerKw: wToKw(unmeteredW),
      sharePct: shareOf(unmeteredW, shareBaseW),
      colorIndex: undefined,
    });
  }

  return {
    ...totals,
    meters: data.meters.map((meter, index) => ({
      id: meter.id,
      name: meter.name,
      containerName: containerNameOf(meter.containerId),
      colorIndex: index % SERIES_COLOR_COUNT,
      efficiencyWPerThs: toEfficiencyWPerThs(meter.powerW, meter.hashrateThs),
      powerKw: wToKw(meter.powerW),
      hashratePhs: thsToPhs(meter.hashrateThs),
      miners: meter.miners,
    })),
    breakdown,
    breakdownRows: toBreakdownRows(breakdown, totalW, shareBaseW, metering),
  };
};
