import type { CsvColumn } from "@tetherto/mdk-ui-foundation";

/** The media type a CSV export is saved with. */
export const CSV_TYPE = "text/csv;charset=utf-8";

/**
 * Rows as records keyed by the CSV column headers, so a JSON export carries the
 * same fields, units and rounding as the CSV one. A field with no value is
 * null, as the CSV leaves its cell empty.
 */
export const toColumnRecords = <Row>(
  columns: CsvColumn<Row>[],
  rows: Row[],
): Array<Record<string, string | number | null>> =>
  rows.map((row) =>
    Object.fromEntries(columns.map((column) => [column.header, column.value(row) ?? null])),
  );
