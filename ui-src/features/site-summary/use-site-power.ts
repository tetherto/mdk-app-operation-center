import { useMemo } from "react";

import { usePowerMetersQuery } from "../../api/use-power-meters-query";
import { describeRequestError } from "../../lib/describe-request-error";
import { type SitePowerTotals, toSitePowerTotals } from "../site-efficiency/site-efficiency-shape";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";

export type SitePowerView =
  | LoadingView
  | ErrorView
  | { status: typeof VIEW_STATUS.READY; totals: SitePowerTotals };

/**
 * What the site draws, for the header stats, refreshed every 30 seconds. It
 * reads the power meters rather than the summary's miner totals: the header
 * says "Consumption" and "Efficiency" without qualifying them, so it has to be
 * the whole site that those words name. The Site Efficiency page reads the
 * same response, so the two never disagree.
 */
export const useSitePower = (): SitePowerView => {
  const { query, url } = usePowerMetersQuery();
  const totals = useMemo(
    () => (query.data === undefined ? undefined : toSitePowerTotals(query.data)),
    [query.data],
  );

  // A failed background refetch keeps the last good readings.
  if (totals !== undefined) return { status: VIEW_STATUS.READY, totals };
  if (query.isError)
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(query.error, url) };
  return { status: VIEW_STATUS.LOADING };
};
