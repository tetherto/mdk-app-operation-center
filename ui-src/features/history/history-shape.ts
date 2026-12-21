import {
  CHART_COLORS,
  computeStats,
  DISPLAY_FRACTION_DIGITS,
  formatFixed,
  formatMinMaxAvg,
  type LineChartCardData,
  roundTo,
  thsToPhs,
  UNITS,
  wToMw,
} from "@tetherto/mdk-react-devkit";

import type { History, HistoryPoint } from "../../api/contract";

const HASHRATE_DIGITS = DISPLAY_FRACTION_DIGITS.HASHRATE_PH;
const POWER_DIGITS = DISPLAY_FRACTION_DIGITS.POWER_MW;

type ChartPoint = { x: number; y: number | null };

/**
 * Chart points in the display unit, rounded to the decimals shown: the chart
 * scales its axis to the data, so unrounded float noise (1e-11 W) would draw as
 * a full-height spike and leave the axis without labels. The footer's min, max
 * and average and the current value are computed from these rounded points too.
 *
 * With the window's bucket starts, every bucket gets a point and one with no
 * data is a gap (`y: null`), so the time axis spans the whole window rather
 * than only the stretch with data.
 */
const toChartPoints = (
  points: HistoryPoint[],
  convert: (value: number) => number,
  fractionDigits: number,
  buckets: readonly number[] = [],
): ChartPoint[] => {
  const byTs = new Map<number, number | null>(buckets.map((ts) => [ts, null]));
  for (const point of points) byTs.set(point.ts, roundTo(convert(point.value), fractionDigits));
  return [...byTs.entries()].sort(([a], [b]) => a - b).map(([x, y]) => ({ x, y }));
};

/** The values of the points that have one. */
const valuesOf = (points: ChartPoint[]): number[] =>
  points.flatMap((point) => (point.y === null ? [] : [point.y]));

/** The footer's min, max and average in the display unit; an empty series has none. */
const footerOf = (
  values: number[],
  unit: string,
  fractionDigits: number,
): LineChartCardData["minMaxAvg"] =>
  values.length === 0
    ? undefined
    : formatMinMaxAvg(
        computeStats(values),
        (value) => `${formatFixed(value, fractionDigits)} ${unit}`,
      );

const latestOf = (values: number[]): number | undefined => values.at(-1);

/** What a history series covers: the whole site, one container, or one rack. */
export const HISTORY_SCOPES = { SITE: "site", CONTAINER: "container", RACK: "rack" } as const;
export type HistoryScopeKind = (typeof HISTORY_SCOPES)[keyof typeof HISTORY_SCOPES];

/** The narrowest scope a history query asks for: a rack, else a container, else the site. */
export const scopeKindOf = (query: {
  containerId?: string | undefined;
  rackId?: string | undefined;
}): HistoryScopeKind => {
  if (query.rackId !== undefined) return HISTORY_SCOPES.RACK;
  if (query.containerId !== undefined) return HISTORY_SCOPES.CONTAINER;
  return HISTORY_SCOPES.SITE;
};

const HASHRATE_LABELS: Record<HistoryScopeKind, string> = {
  [HISTORY_SCOPES.SITE]: "Site Hash Rate",
  [HISTORY_SCOPES.CONTAINER]: "Container Hash Rate",
  [HISTORY_SCOPES.RACK]: "Rack Hash Rate",
};

/**
 * History is sampled from the miners' own readings, not from the meters, so
 * the site series says whose consumption it is: the site's own total, which
 * the header and Site Efficiency show, is the larger figure.
 */
const POWER_LABELS: Record<HistoryScopeKind, string> = {
  [HISTORY_SCOPES.SITE]: "Miners Consumption",
  [HISTORY_SCOPES.CONTAINER]: "Container Consumption",
  [HISTORY_SCOPES.RACK]: "Rack Consumption",
};

/**
 * Hashrate history as chart data, in PH/s: the measured series plus a flat
 * nominal line over the same window, each with its current value in the legend,
 * the measured series' current value highlighted in the header, and min / max /
 * average of the measured series in the footer.
 */
export const toHashrateChart = (
  history: Extract<History, { metric: "hashrate" }>,
  scope: HistoryScopeKind = HISTORY_SCOPES.SITE,
  buckets?: readonly number[],
): LineChartCardData => {
  const site = toChartPoints(history.points, thsToPhs, HASHRATE_DIGITS, buckets);
  const values = valuesOf(site);
  const nominalPhs = thsToPhs(history.nominal);
  const latest = latestOf(values);

  const siteDataset: LineChartCardData["datasets"][number] = {
    label: HASHRATE_LABELS[scope],
    borderColor: CHART_COLORS.secondaryOrange,
    data: site,
  };
  if (latest !== undefined)
    siteDataset.currentValue = {
      value: formatFixed(latest, HASHRATE_DIGITS),
      unit: UNITS.HASHRATE_PH_S,
    };

  const data: LineChartCardData = {
    yTicksFormatter: (value) => formatFixed(value, HASHRATE_DIGITS),
    priceFormatter: (value) => formatFixed(value, HASHRATE_DIGITS),
    datasets: [
      siteDataset,
      {
        label: "Nominal Hash Rate",
        borderColor: CHART_COLORS.grey,
        lineStyle: "dashed",
        data: site.map((point) => ({ x: point.x, y: nominalPhs })),
        currentValue: {
          value: formatFixed(nominalPhs, HASHRATE_DIGITS),
          unit: UNITS.HASHRATE_PH_S,
        },
      },
    ],
  };
  const footer = footerOf(values, UNITS.HASHRATE_PH_S, HASHRATE_DIGITS);
  if (footer !== undefined) data.minMaxAvg = footer;
  return data;
};

/** Power history as chart data, in MW, with the latest value in the legend and min / max / average in the footer. */
export const toPowerChart = (
  history: Extract<History, { metric: "power" }>,
  scope: HistoryScopeKind = HISTORY_SCOPES.SITE,
  buckets?: readonly number[],
): LineChartCardData => {
  const series = toChartPoints(history.points, wToMw, POWER_DIGITS, buckets);
  const values = valuesOf(series);
  const latest = latestOf(values);

  const dataset: LineChartCardData["datasets"][number] = {
    label: POWER_LABELS[scope],
    borderColor: CHART_COLORS.secondaryOrange,
    data: series,
  };
  if (latest !== undefined)
    dataset.currentValue = { value: formatFixed(latest, POWER_DIGITS), unit: UNITS.POWER_MW };

  const data: LineChartCardData = {
    yTicksFormatter: (value) => formatFixed(value, POWER_DIGITS),
    priceFormatter: (value) => formatFixed(value, POWER_DIGITS),
    datasets: [dataset],
  };
  const footer = footerOf(values, UNITS.POWER_MW, POWER_DIGITS);
  if (footer !== undefined) data.minMaxAvg = footer;
  return data;
};
