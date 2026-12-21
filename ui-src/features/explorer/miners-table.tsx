import { type CsvColumn, csvNumber } from "@tetherto/mdk-ui-foundation";
import {
  DISPLAY_FRACTION_DIGITS,
  SOCKET_STATE_LABELS,
  UNITS,
  formatEfficiency,
  formatHashrateThs,
  formatPowerW,
} from "@tetherto/mdk-react-devkit";
import type { DataTableColumnDef, DataTableSortingState } from "@tetherto/mdk-react-devkit";

import type { MinerExplorerRow } from "./explorer-shape";
import { COLUMN_SIZE, ExplorerTable } from "./explorer-table";

const COLUMNS: DataTableColumnDef<MinerExplorerRow>[] = [
  { accessorKey: "serial", header: "Serial", size: COLUMN_SIZE },
  { accessorKey: "ip", header: "IP", size: COLUMN_SIZE },
  { accessorKey: "containerName", header: "Container", size: COLUMN_SIZE },
  { accessorKey: "position", header: "Position", size: COLUMN_SIZE },
  {
    accessorKey: "status",
    header: "Status",
    size: COLUMN_SIZE,
    cell: ({ row }) => SOCKET_STATE_LABELS[row.original.status],
  },
  {
    accessorKey: "efficiencyWPerThs",
    header: "Efficiency",
    size: COLUMN_SIZE,
    // Passed rather than left to the default, which is W/TH on this devkit.
    cell: ({ row }) =>
      formatEfficiency(row.original.efficiencyWPerThs, UNITS.EFFICIENCY_W_PER_TH_S),
  },
  {
    accessorKey: "hashrateThs",
    header: "Hash rate",
    size: COLUMN_SIZE,
    cell: ({ row }) => formatHashrateThs(row.original.hashrateThs),
  },
  {
    accessorKey: "powerW",
    header: "Consumption",
    size: COLUMN_SIZE,
    cell: ({ row }) => formatPowerW(row.original.powerW),
  },
];

/** The Miners tab's CSV: the table's columns, as numbers in the units the headers name. */
export const MINER_CSV_COLUMNS: CsvColumn<MinerExplorerRow>[] = [
  { header: "Serial", value: (row) => row.serial },
  { header: "IP", value: (row) => row.ip },
  { header: "Container", value: (row) => row.containerName },
  { header: "Position", value: (row) => row.position },
  { header: "Status", value: (row) => SOCKET_STATE_LABELS[row.status] },
  {
    header: `Efficiency (${UNITS.EFFICIENCY_W_PER_TH_S})`,
    value: (row) => csvNumber(row.efficiencyWPerThs, DISPLAY_FRACTION_DIGITS.EFFICIENCY),
  },
  {
    header: `Hash rate (${UNITS.HASHRATE_TH_S})`,
    value: (row) => csvNumber(row.hashrateThs, DISPLAY_FRACTION_DIGITS.HASHRATE_TH),
  },
  {
    header: `Consumption (${UNITS.POWER_W})`,
    value: (row) => csvNumber(row.powerW, DISPLAY_FRACTION_DIGITS.POWER_W),
  },
];

type MinersTableProps = {
  rows: MinerExplorerRow[];
  sorting: DataTableSortingState;
  onSortingChange: (sorting: DataTableSortingState) => void;
  loading: boolean;
  onRowClick: (row: MinerExplorerRow) => void;
};

export const MinersTable = ({
  rows,
  sorting,
  onSortingChange,
  loading,
  onRowClick,
}: MinersTableProps) => (
  <ExplorerTable
    columns={COLUMNS}
    rows={rows}
    sorting={sorting}
    onSortingChange={onSortingChange}
    loading={loading}
    onRowClick={onRowClick}
  />
);
