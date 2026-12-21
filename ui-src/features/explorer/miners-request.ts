import { mdkFetchParsed } from "@tetherto/mdk-ui-foundation";
import {
  type Miner,
  MINERS_MAX_PAGE_SIZE,
  type MinersQuery,
  minersPageSchema,
} from "../../api/contract";
import type { ExplorerFilter } from "./explorer-shape";
import type { MinerSort } from "./explorer-sort";

/** Pages the CSV export asks for at a time, so a large site is not hit with every page at once. */
export const EXPORT_PAGES_PER_BATCH = 4;

/**
 * The miners query for one page of the filter; a blank search is left out, and
 * so is the sort while the table sorts by no column, which leaves the route in
 * the site's own order.
 */
export const toMinersQuery = (
  filter: ExplorerFilter,
  page: number,
  pageSize: number,
  sort?: MinerSort,
): MinersQuery => {
  const search = filter.search.trim();
  return {
    page,
    pageSize,
    ...(search === "" ? {} : { search }),
    ...(filter.containerId === undefined ? {} : { containerId: filter.containerId }),
    ...sort,
  };
};

/** The query string of `GET /api/miners`, named after `minersQuerySchema`. */
export const toMinersSearchParams = (query: MinersQuery): URLSearchParams => {
  const params = new URLSearchParams();
  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.pageSize !== undefined) params.set("pageSize", String(query.pageSize));
  if (query.search !== undefined) params.set("search", query.search);
  if (query.containerId !== undefined) params.set("containerId", query.containerId);
  if (query.sort !== undefined) params.set("sort", query.sort);
  if (query.direction !== undefined) params.set("direction", query.direction);
  return params;
};

export const minersPageUrl = (minersUrl: string, query: MinersQuery): string =>
  `${minersUrl}?${toMinersSearchParams(query).toString()}`;

const fetchPage = (
  minersUrl: string,
  filter: ExplorerFilter,
  page: number,
  sort: MinerSort | undefined,
) =>
  mdkFetchParsed(
    minersPageUrl(minersUrl, toMinersQuery(filter, page, MINERS_MAX_PAGE_SIZE, sort)),
    (body) => minersPageSchema.parse(body),
  );

// One batch in parallel, then the next: recursion keeps the batches in order.
const fetchPagesInBatches = async (
  minersUrl: string,
  filter: ExplorerFilter,
  pages: number[],
  sort: MinerSort | undefined,
): Promise<Miner[]> => {
  if (pages.length === 0) return [];
  const batch = await Promise.all(
    pages.slice(0, EXPORT_PAGES_PER_BATCH).map((page) => fetchPage(minersUrl, filter, page, sort)),
  );
  const rest = await fetchPagesInBatches(
    minersUrl,
    filter,
    pages.slice(EXPORT_PAGES_PER_BATCH),
    sort,
  );
  return [...batch.flatMap((minersPage) => minersPage.items), ...rest];
};

/**
 * Every miner the filter matches, for the CSV export: the first page tells the
 * total, then the other pages load a few at a time, at the largest page size.
 * Each page is asked for in the table's order, so the file reads down the
 * screen's column.
 */
export const fetchAllMiners = async (
  minersUrl: string,
  filter: ExplorerFilter,
  sort?: MinerSort,
): Promise<Miner[]> => {
  const first = await fetchPage(minersUrl, filter, 1, sort);
  const pageCount = Math.ceil(first.total / MINERS_MAX_PAGE_SIZE);
  const otherPages = Array.from({ length: Math.max(pageCount - 1, 0) }, (_, i) => i + 2);
  return [...first.items, ...(await fetchPagesInBatches(minersUrl, filter, otherPages, sort))];
};
