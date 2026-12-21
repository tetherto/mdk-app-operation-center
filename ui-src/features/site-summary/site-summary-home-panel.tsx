import {
  DISPLAY_FRACTION_DIGITS,
  ErrorCard,
  FALLBACK,
  formatFixed,
  Loader,
  SingleStatCard,
  UNITS,
} from "@tetherto/mdk-react-devkit";

import { siteHeadlineOf } from "../site-efficiency/site-efficiency-shape";
import { VIEW_STATUS } from "../../lib/view-status";
import { useSitePower } from "./use-site-power";
import { useSiteSummary } from "./use-site-summary";

/** A card's number, or "-" where the meters have none to show yet. */
const formatValue = (value: number | undefined, fractionDigits: number): string =>
  value === undefined ? FALLBACK : formatFixed(value, fractionDigits);

/**
 * The site totals as compact cards on the dashboard's Home (too narrow for the
 * stats strip). Same four figures from the same two reads, so the two renderings
 * of the strip always agree.
 */
export const SiteSummaryHomePanel = () => {
  const summary = useSiteSummary();
  const power = useSitePower();
  if (summary.status === VIEW_STATUS.LOADING) return <Loader />;
  if (summary.status === VIEW_STATUS.ERROR)
    return <ErrorCard title="Could not load the site summary" error={summary.message} />;

  const { miners, hashratePhs } = summary.stats;
  const site = power.status === VIEW_STATUS.READY ? siteHeadlineOf(power.totals) : undefined;

  return (
    <div className="op-centre-lite-home-panel">
      <SingleStatCard name="Miners online" value={`${miners.online} / ${miners.total}`} />
      <SingleStatCard
        name="Hashrate"
        value={formatFixed(hashratePhs, DISPLAY_FRACTION_DIGITS.HASHRATE_PH)}
        unit={UNITS.HASHRATE_PH_S}
      />
      <SingleStatCard
        name="Consumption"
        value={formatValue(site?.consumptionMw, DISPLAY_FRACTION_DIGITS.POWER_MW)}
        unit={UNITS.POWER_MW}
      />
      <SingleStatCard
        name="Efficiency"
        value={formatValue(site?.efficiencyWPerThs, DISPLAY_FRACTION_DIGITS.EFFICIENCY)}
        unit={UNITS.EFFICIENCY_W_PER_TH_S}
      />
    </div>
  );
};
