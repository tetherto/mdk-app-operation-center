import { type CsvColumn, csvNumber } from "@tetherto/mdk-ui-foundation";
import {
  DISPLAY_FRACTION_DIGITS,
  UNITS,
  formatEfficiency,
  formatHashratePhs,
  formatPowerKw,
} from "@tetherto/mdk-react-devkit";
import type { DataTableColumnDef, DataTableSortingState } from "@tetherto/mdk-react-devkit";

import type { RackExplorerRow } from "./explorer-shape";
import { COLUMN_SIZE, ExplorerTable } from "./explorer-table";

const COLUMNS: DataTableColumnDef<RackExplorerRow>[] = [
  { accessorKey: "name", header: "Rack", size: COLUMN_SIZE },
  { accessorKey: "containerName", header: "Container", size: COLUMN_SIZE },
  {
    accessorKey: "efficiencyWPerThs",
    header: "Efficiency",
    size: COLUMN_SIZE,
    // Passed rather than left to the default, which is W/TH on this devkit.
    cell: ({ row }) =>
      formatEfficiency(row.original.efficiencyWPerThs, UNITS.EFFICIENCY_W_PER_TH_S),
  },
  {
    accessorKey: "hashratePhs",
    header: "Hash rate",
    size: COLUMN_SIZE,
    cell: ({ row }) => formatHashratePhs(row.original.hashratePhs),
  },
  {
    accessorKey: "powerKw",
    header: "Consumption",
    size: COLUMN_SIZE,
    cell: ({ row }) => formatPowerKw(row.original.powerKw),
  },
];

/** The Racks tab's CSV: the table's columns, as numbers in the units the headers name. */
export const RACK_CSV_COLUMNS: CsvColumn<RackExplorerRow>[] = [
  { header: "Rack", value: (row) => row.name },
  { header: "Container", value: (row) => row.containerName },
  {
    header: `Efficiency (${UNITS.EFFICIENCY_W_PER_TH_S})`,
    value: (row) => csvNumber(row.efficiencyWPerThs, DISPLAY_FRACTION_DIGITS.EFFICIENCY),
  },
  {
    header: `Hash rate (${UNITS.HASHRATE_PH_S})`,
    value: (row) => csvNumber(row.hashratePhs, DISPLAY_FRACTION_DIGITS.HASHRATE_PH),
  },
  {
    header: `Consumption (${UNITS.POWER_KW})`,
    value: (row) => csvNumber(row.powerKw, DISPLAY_FRACTION_DIGITS.POWER_KW),
  },
];

type RacksTableProps = {
  rows: RackExplorerRow[];
  sorting: DataTableSortingState;
  onSortingChange: (sorting: DataTableSortingState) => void;
  onRowClick: (row: RackExplorerRow) => void;
};

export const RacksTable = ({ rows, sorting, onSortingChange, onRowClick }: RacksTableProps) => (
  <ExplorerTable
    columns={COLUMNS}
    rows={rows}
    sorting={sorting}
    onSortingChange={onSortingChange}
    onRowClick={onRowClick}
  />
);
