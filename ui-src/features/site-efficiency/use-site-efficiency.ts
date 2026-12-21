import { useMemo } from "react";

import { useContainersQuery } from "../../api/use-containers-query";
import { usePowerMetersQuery } from "../../api/use-power-meters-query";
import { describeRequestError } from "../../lib/describe-request-error";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";
import { type SiteEfficiencyView, toSiteEfficiencyView } from "./site-efficiency-shape";

export type SiteEfficiencyQueryView =
  | LoadingView
  | ErrorView
  | { status: typeof VIEW_STATUS.READY; view: SiteEfficiencyView };

/**
 * The power meters, refreshed every 30 seconds, with each meter's container
 * named from the shared containers read (ids until it loads).
 */
export const useSiteEfficiency = (): SiteEfficiencyQueryView => {
  const { query, url } = usePowerMetersQuery();
  const containers = useContainersQuery().query.data;

  const view = useMemo(() => {
    if (query.data === undefined) return undefined;
    const names = new Map(containers?.containers.map(({ id, name }) => [id, name]));
    return toSiteEfficiencyView(query.data, names);
  }, [query.data, containers]);

  // A failed background refetch keeps the last good readings.
  if (view !== undefined) return { status: VIEW_STATUS.READY, view };
  if (query.isError)
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(query.error, url) };
  return { status: VIEW_STATUS.LOADING };
};
