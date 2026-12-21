import { useMdkApp, useQuery } from "@tetherto/mdk-react-adapter";
import { mdkFetchParsed } from "@tetherto/mdk-ui-foundation";

import { type Miner, minersPageSchema } from "../../api/contract";
import { QUERY_KEYS } from "../../api/query-keys";
import { API_ROUTES } from "../../api/routes";
import { describeRequestError } from "../../lib/describe-request-error";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";
import type { ExplorerFilter } from "./explorer-shape";
import type { MinerSort } from "./explorer-sort";
import { minersPageUrl, toMinersQuery } from "./miners-request";

const MINERS_REFETCH_MS = 30_000;

export type ExplorerMinersView =
  | LoadingView
  | ErrorView
  | {
      status: typeof VIEW_STATUS.READY;
      miners: Miner[];
      total: number;
      /** True while these are the previous page's miners and the asked-for page loads. */
      stale: boolean;
    };

/**
 * One page of the miners the filter matches. The route pages, searches and
 * sorts, so only this page is fetched and the sort covers every match, not
 * these rows; the previous page stays on screen while the next loads.
 */
export const useExplorerMiners = (
  filter: ExplorerFilter,
  page: number,
  pageSize: number,
  sort: MinerSort | undefined,
): ExplorerMinersView => {
  const { apiUrl } = useMdkApp();
  const url = minersPageUrl(apiUrl(API_ROUTES.MINERS), toMinersQuery(filter, page, pageSize, sort));

  const query = useQuery({
    queryKey: QUERY_KEYS.live("miners", url),
    queryFn: () => mdkFetchParsed(url, (body) => minersPageSchema.parse(body)),
    refetchInterval: MINERS_REFETCH_MS,
    placeholderData: (previous) => previous,
  });

  if (query.data !== undefined) {
    return {
      status: VIEW_STATUS.READY,
      miners: query.data.items,
      total: query.data.total,
      stale: query.isPlaceholderData,
    };
  }
  if (query.isError)
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(query.error, url) };
  return { status: VIEW_STATUS.LOADING };
};
