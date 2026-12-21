import type { DataTableSortingState } from "@tetherto/mdk-react-devkit";

import type { MinerSortField, SortDirection } from "../../api/contract";
import type { RackExplorerRow } from "./explorer-shape";

/**
 * Ordering the Explorer's tables, across every row the filter matched and not
 * only the page on screen: the Racks tab holds all its racks, so it sorts them
 * here before paging; the Miners tab pages on the server, so it sends the sort
 * to `GET /api/miners` instead (plugin/lib/aggregate.js).
 *
 * Both sort naturally, so numbers inside a name count as numbers: "PDU 9-1"
 * before "PDU 16-4", socket "9" before "13", "10.0.1.9" before "10.0.1.10".
 * plugin/lib/order.js is the plugin's copy of that order, and
 * api/explorer-order.test.ts holds the two to the same cases.
 */
const collator = new Intl.Collator("en", { numeric: true });

export const compareText = (a: string, b: string): number => collator.compare(a, b);

export const compareNumber = (a: number, b: number): number => {
  if (a === b) return 0;
  return a < b ? -1 : 1;
};

const compareValues = (a: string | number, b: string | number): number => {
  if (typeof a === "string" || typeof b === "string") return compareText(String(a), String(b));
  return compareNumber(a, b);
};

/** What the table's sorting state asks for; undefined while it sorts by no column. */
export type ColumnSort = { columnId: string; direction: SortDirection };

export const columnSortOf = (sorting: DataTableSortingState): ColumnSort | undefined => {
  const [first] = sorting;
  if (first === undefined) return undefined;
  return { columnId: first.id, direction: first.desc ? "desc" : "asc" };
};

/** Identifies the sort, for the page key that sends a table back to page 1. */
export const sortKey = (sorting: DataTableSortingState): string => {
  const sort = columnSortOf(sorting);
  return sort === undefined ? "" : `${sort.columnId}:${sort.direction}`;
};

/** A cell with no value: a rack or miner with no hashrate has no efficiency. */
type SortValue = string | number | undefined;

/**
 * Rows in the column's order, the ones whose cell is empty last whichever way
 * the column points: an empty cell is not the most efficient rack on the site.
 * Rows that compare equal keep the order they came in, as sorting is stable.
 */
const sortRows = <Row>(
  rows: Row[],
  valueOf: (row: Row) => SortValue,
  direction: SortDirection,
): Row[] => {
  const sign = direction === "desc" ? -1 : 1;
  const filled: { row: Row; value: string | number }[] = [];
  const empty: Row[] = [];
  for (const row of rows) {
    const value = valueOf(row);
    if (value === undefined) empty.push(row);
    else filled.push({ row, value });
  }
  filled.sort((a, b) => sign * compareValues(a.value, b.value));
  return [...filled.map((entry) => entry.row), ...empty];
};

/** What each sortable Racks column orders by, keyed by the column's id. */
const RACK_SORT_VALUES: Record<string, (row: RackExplorerRow) => SortValue> = {
  name: (row) => row.name,
  containerName: (row) => row.containerName,
  efficiencyWPerThs: (row) => row.efficiencyWPerThs,
  hashratePhs: (row) => row.hashratePhs,
  powerKw: (row) => row.powerKw,
};

/** Every rack the filter matched, in the table's order; unsorted when it sorts by none. */
export const sortRackRows = (
  rows: RackExplorerRow[],
  sorting: DataTableSortingState,
): RackExplorerRow[] => {
  const sort = columnSortOf(sorting);
  if (sort === undefined) return rows;
  const valueOf = RACK_SORT_VALUES[sort.columnId];
  if (valueOf === undefined) return rows;
  return sortRows(rows, valueOf, sort.direction);
};

/** The miners route's sort field for each sortable column of the Miners tab. */
const MINER_SORT_BY_COLUMN: Record<string, MinerSortField> = {
  serial: "serial",
  ip: "ip",
  containerName: "container",
  position: "position",
  status: "status",
  efficiencyWPerThs: "efficiency",
  hashrateThs: "hashrate",
  powerW: "power",
};

/** The `sort` and `direction` of a miners query. */
export type MinerSort = { sort: MinerSortField; direction: SortDirection };

/** What the Miners tab asks the route to order by; undefined leaves it in the site's own order. */
export const toMinerSort = (sorting: DataTableSortingState): MinerSort | undefined => {
  const sort = columnSortOf(sorting);
  if (sort === undefined) return undefined;
  const field = MINER_SORT_BY_COLUMN[sort.columnId];
  if (field === undefined) return undefined;
  return { sort: field, direction: sort.direction };
};
