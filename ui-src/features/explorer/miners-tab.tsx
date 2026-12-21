import { ErrorCard, type DataTableSortingState, Spinner } from "@tetherto/mdk-react-devkit";
import { VIEW_STATUS } from "../../lib/view-status";
import { useMemo } from "react";

import { ExplorerTableFooter } from "./explorer-table-footer";
import { type ExplorerFilter, type MinerExplorerRow, toMinerRow } from "./explorer-shape";
import { type MinerSort } from "./explorer-sort";
import { MinersTable } from "./miners-table";
import { useExplorerMiners } from "./use-explorer-miners";

type MinersTabProps = {
  filter: ExplorerFilter;
  containerNames: ReadonlyMap<string, string>;
  page: number;
  pageSize: number;
  sorting: DataTableSortingState;
  /** What `sorting` asks the route for; undefined leaves it in the site's own order. */
  sort: MinerSort | undefined;
  onSortingChange: (sorting: DataTableSortingState) => void;
  onPageChange: (page: number) => void;
  onRowClick: (row: MinerExplorerRow) => void;
};

/** The miners the filter matches, one page at a time from the miners route. */
export const MinersTab = ({
  filter,
  containerNames,
  page,
  pageSize,
  sorting,
  sort,
  onSortingChange,
  onPageChange,
  onRowClick,
}: MinersTabProps) => {
  const view = useExplorerMiners(filter, page, pageSize, sort);
  // Shaped once per response: `view` is rebuilt every render, its miners are not.
  const miners = view.status === VIEW_STATUS.READY ? view.miners : undefined;
  const rows = useMemo(
    () => (miners ?? []).map((miner) => toMinerRow(miner, containerNames)),
    [miners, containerNames],
  );

  if (view.status === VIEW_STATUS.LOADING) return <Spinner type="circle" />;
  if (view.status === VIEW_STATUS.ERROR) {
    return <ErrorCard title="Could not load the miners" error={view.message} />;
  }
  return (
    <>
      <MinersTable
        rows={rows}
        sorting={sorting}
        onSortingChange={onSortingChange}
        loading={view.stale}
        onRowClick={onRowClick}
      />
      <ExplorerTableFooter
        page={page}
        pageSize={pageSize}
        total={view.total}
        onPageChange={onPageChange}
      />
    </>
  );
};
