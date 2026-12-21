import {
  ErrorCard,
  LineChartCard,
  type LineChartCardData,
  Loader,
} from "@tetherto/mdk-react-devkit";
import { useMemo } from "react";

import { VIEW_STATUS } from "../../lib/view-status";
import type { HistoryToggle } from "./history-intervals";
import type { HistoryView } from "./use-history";

const EMPTY_CHART: LineChartCardData = { datasets: [] };

/**
 * A dashed series (nominal) keys as a dash, so its legend matches its line. The
 * devkit's key is a box whatever the line style; solid series keep it.
 */
const withDashedKeys = (data: LineChartCardData): LineChartCardData => ({
  ...data,
  datasets: data.datasets.map((dataset) =>
    dataset.lineStyle === "dashed"
      ? {
          ...dataset,
          legendIcon: (
            <span className="op-centre-lite-legend-dash" style={{ color: dataset.borderColor }} />
          ),
        }
      : dataset,
  ),
});

type HistoryChartCardProps = {
  title: string;
  view: HistoryView;
  /** The window or bucket toggle; a chart whose window is picked elsewhere has none. */
  toggle?: HistoryToggle;
  /** The time axis labels (date-fns pattern). */
  axisFormat: string;
  /** Start the y axis at zero, as for power: an amount read from nothing up. */
  beginAtZero?: boolean;
};

/**
 * A history series as a line chart card with its toggle and min / max / average
 * footer. The chart fits the whole series it is given: the series carries every
 * bucket of its window (empty ones as gaps), so the axis spans the window.
 */
export const HistoryChartCard = ({
  title,
  view,
  toggle,
  axisFormat,
  beginAtZero = false,
}: HistoryChartCardProps) => {
  // One data object per body, so a re-render of the page does not hand the chart new data.
  const chart = view.status === VIEW_STATUS.READY ? view.chart : undefined;
  const data = useMemo(() => (chart === undefined ? EMPTY_CHART : withDashedKeys(chart)), [chart]);
  if (view.status === VIEW_STATUS.ERROR)
    return <ErrorCard title={`Could not load ${title.toLowerCase()}`} error={view.message} />;

  // A new window keeps the previous chart on screen while it loads: it dims
  // under a loader. The card's own `isLoading` swaps the chart out, and the
  // chart it remounts afterwards does not draw, so it is for the first load only.
  const stale = view.status === VIEW_STATUS.READY && view.stale;

  return (
    <div className="op-centre-lite-history" data-stale={stale} aria-busy={stale}>
      {stale ? <Loader className="op-centre-lite-history__loader" /> : null}
      <LineChartCard
        title={title}
        data={data}
        isLoading={view.status === VIEW_STATUS.LOADING}
        timelineOptions={toggle?.options}
        timeline={toggle?.value}
        onTimelineChange={toggle?.onChange}
        chartProps={{
          customDateFormat: axisFormat,
          disableAutoRange: true,
          beginAtZero,
        }}
        detailLegends
        minHeight={280}
      />
    </div>
  );
};
