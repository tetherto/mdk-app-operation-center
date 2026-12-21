import { thsToPhs } from "@tetherto/mdk-react-devkit";
import type { SiteSummary } from "../../api/contract";

/** The fleet's own totals, in the units the stats boxes display. */
export type SiteStats = {
  miners: SiteSummary["miners"];
  hashratePhs: number;
};

/**
 * Shapes `GET /api/site/summary` for the stats strip: the miner counts, and
 * TH/s to PH/s. The strip's consumption and efficiency are the whole site's,
 * meters included, and come from the power meters instead — this summary only
 * knows what the miners themselves report (see `useSitePower`).
 */
export const toSiteStats = (summary: SiteSummary): SiteStats => ({
  miners: summary.miners,
  hashratePhs: thsToPhs(summary.hashrateThs),
});
