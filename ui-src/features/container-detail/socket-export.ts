import {
  type LayoutView,
  SOCKET_CSV_COLUMNS,
  socketCsvFileName,
  socketRowsOf,
} from "@tetherto/mdk-react-devkit";
import { downloadText, toCsvColumns } from "@tetherto/mdk-ui-foundation";

import type { Miner } from "../../api/contract";

import { CSV_TYPE } from "../../lib/csv";

/**
 * Writes the container's sockets out as a CSV.
 *
 * The devkit builds the rows and the file name, the foundation turns them into
 * text and saves it; this is the one place that joins them.
 */
export const exportSocketCsv = (layout: LayoutView<Miner>): void =>
  downloadText(
    toCsvColumns(SOCKET_CSV_COLUMNS, socketRowsOf(layout)),
    socketCsvFileName(layout),
    CSV_TYPE,
  );
