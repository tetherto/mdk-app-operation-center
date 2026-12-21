import type { ExportFormat } from "@tetherto/mdk-react-devkit";
import {
  type CsvColumn,
  downloadJson,
  downloadText,
  toCsvColumns,
} from "@tetherto/mdk-ui-foundation";
import { useMdkApp } from "@tetherto/mdk-react-adapter";

import { useState } from "react";

import { API_ROUTES } from "../../api/routes";

import { CSV_TYPE, toColumnRecords } from "../../lib/csv";
import { type ExplorerFilter, type RackExplorerRow, toMinerRow } from "./explorer-shape";
import type { MinerSort } from "./explorer-sort";
import { type Tab, TABS } from "./explorer-tabs";

import { fetchAllMiners } from "./miners-request";

import { MINER_CSV_COLUMNS } from "./miners-table";

import { RACK_CSV_COLUMNS } from "./racks-table";

type ExplorerExportInput = {
  tab: Tab;
  /** The racks the filter keeps, already all here and in the table's order. */
  racks: RackExplorerRow[];
  /** The filter the Miners tab shows; its miners are fetched on export. */
  minersFilter: ExplorerFilter;
  /** The order the Miners tab is in, asked of the route page by page. */
  minersSort: MinerSort | undefined;
  containerNames: ReadonlyMap<string, string>;
};

export type ExplorerExport = {
  /** Saves the rows in `format`; the devkit's ExportButton spins until it settles. */
  exportRows: (format: ExportFormat) => Promise<void>;
  /** Set when the last export failed. */
  error: string | undefined;
};

/** One table's rows saved as `<name>.csv` or `<name>.json`, with the same columns either way. */
const save = <Row>(format: ExportFormat, name: string, columns: CsvColumn<Row>[], rows: Row[]) => {
  if (format === "json") downloadJson(toColumnRecords(columns, rows), `${name}.json`);
  else downloadText(toCsvColumns(columns, rows), `${name}.csv`, CSV_TYPE);
};

/**
 * Exports every row the tab's filter matches, as CSV or JSON, not only the page
 * on screen, in the order the table is sorted in.
 */
export const useExplorerExport = ({
  tab,
  racks,
  minersFilter,
  minersSort,
  containerNames,
}: ExplorerExportInput): ExplorerExport => {
  const { apiUrl } = useMdkApp();
  const [error, setError] = useState<string | undefined>(undefined);

  const exportRows = async (format: ExportFormat): Promise<void> => {
    setError(undefined);
    // The button swallows a rejection, so a failure on either tab is reported here.
    try {
      if (tab === TABS.RACKS) {
        save(format, "racks", RACK_CSV_COLUMNS, racks);
        return;
      }
      const miners = await fetchAllMiners(apiUrl(API_ROUTES.MINERS), minersFilter, minersSort);
      const rows = miners.map((miner) => toMinerRow(miner, containerNames));
      save(format, "miners", MINER_CSV_COLUMNS, rows);
    } catch {
      setError(`Could not export the ${tab === TABS.RACKS ? "racks" : "miners"}. Try again.`);
    }
  };

  return { exportRows, error };
};
