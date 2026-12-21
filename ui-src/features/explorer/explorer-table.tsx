import {
  DataTable,
  type DataTableColumnDef,
  type DataTableSortingState,
} from "@tetherto/mdk-react-devkit";
import { useLayoutEffect, useMemo, useState } from "react";

// DataTable sets each column's width to its `size` (150px by default); a small
// size lets the columns share the table width instead.
export const COLUMN_SIZE = 1;

/** The ">" at the end of a clickable Explorer row. */
const RowChevron = () => (
  <svg
    className="op-centre-lite-explorer__chevron"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

type ExplorerTableProps<Row> = {
  columns: DataTableColumnDef<Row>[];
  rows: Row[];
  /** The column the whole list is ordered by; the headers show it and change it. */
  sorting: DataTableSortingState;
  onSortingChange: (sorting: DataTableSortingState) => void;
  /** True while the rows are the previous page's and the next loads. */
  loading?: boolean;
  onRowClick: (row: Row) => void;
};

/**
 * `rows` is one page of a list already ordered as the headers say — by the
 * Explorer for the racks, by the miners route for the miners — so the table
 * must not order it again: sorting the ten rows on screen is what showed the
 * highest of the page instead of the highest of the site. TanStack's sort is
 * stable, so a comparator that calls everything a tie leaves the page as given,
 * while the headers stay clickable and keep showing which column is sorted.
 * MDK friction: DataTable does not pass `manualSorting` through.
 */
const KEEP_GIVEN_ORDER = () => 0;

/**
 * The rows the table gets: none until it has mounted. The devkit DataTable
 * (TanStack) answers its sorted rows by queuing a page reset that runs a
 * microtask later; with rows already there on the first render (cached by
 * another page) that update reaches the table before React mounts it, and
 * React logs an error. A layout effect hands the rows over after mount and
 * before the browser paints, so nothing shows empty. MDK friction: DataTable
 * does not pass `autoResetPageIndex` through.
 */
const useRowsAfterMount = <Row,>(rows: Row[]): Row[] => {
  const [mounted, setMounted] = useState(false);
  useLayoutEffect(() => setMounted(true), []);
  return mounted ? rows : NO_ROWS;
};

const NO_ROWS: never[] = [];

/** One page of Explorer rows: the given columns, then a chevron, and every row clickable. */
export const ExplorerTable = <Row extends { id: string }>({
  columns,
  rows,
  sorting,
  onSortingChange,
  loading = false,
  onRowClick,
}: ExplorerTableProps<Row>) => {
  const withChevron = useMemo<DataTableColumnDef<Row>[]>(
    () => [
      ...columns.map((column) => ({ ...column, sortingFn: KEEP_GIVEN_ORDER })),
      {
        id: "open",
        header: "",
        size: COLUMN_SIZE,
        enableSorting: false,
        cell: () => <RowChevron />,
      },
    ],
    [columns],
  );
  const data = useRowsAfterMount(rows);
  return (
    <DataTable<Row>
      data={data}
      columns={withChevron}
      getRowId={(row) => row.id}
      enablePagination={false}
      sorting={sorting}
      onSortingChange={onSortingChange}
      loading={loading}
      onRowClick={onRowClick}
      tableClassName="op-centre-lite-explorer__table"
    />
  );
};
