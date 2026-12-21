import { useMdkApp, useQuery } from "@tetherto/mdk-react-adapter";
import { mdkFetchParsed } from "@tetherto/mdk-ui-foundation";

import { siteSummarySchema } from "../../api/contract";
import { QUERY_KEYS } from "../../api/query-keys";
import { API_ROUTES } from "../../api/routes";
import { describeRequestError } from "../../lib/describe-request-error";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";
import { type SiteStats, toSiteStats } from "./site-summary-shape";

const SUMMARY_REFETCH_MS = 30_000;

export type SiteSummaryView =
  | LoadingView
  | ErrorView
  | { status: typeof VIEW_STATUS.READY; stats: SiteStats };

/** Site-wide totals for the stats strip, refreshed every 30 seconds. */
export const useSiteSummary = (): SiteSummaryView => {
  const { apiUrl } = useMdkApp();
  const url = apiUrl(API_ROUTES.SITE_SUMMARY);

  const query = useQuery({
    queryKey: QUERY_KEYS.live("site-summary", url),
    queryFn: () => mdkFetchParsed(url, (body) => siteSummarySchema.parse(body)),
    refetchInterval: SUMMARY_REFETCH_MS,
  });

  // A failed background refetch keeps the last good totals; the error shows only
  // when there is nothing to show.
  if (query.data !== undefined)
    return { status: VIEW_STATUS.READY, stats: toSiteStats(query.data) };
  if (query.isError)
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(query.error, url) };
  return { status: VIEW_STATUS.LOADING };
};
