import type { CsvColumn } from "@tetherto/mdk-ui-foundation";
import { describe, expect, it } from "vitest";

import { toColumnRecords } from "./csv";

type Row = { name: string; powerKw: number | undefined };

const COLUMNS: CsvColumn<Row>[] = [
  { header: "Rack", value: (row) => row.name },
  { header: "Consumption (kW)", value: (row) => row.powerKw },
];

describe("toColumnRecords", () => {
  it("keys each row by the CSV headers, in column order", () => {
    const records = toColumnRecords(COLUMNS, [{ name: "Rack 1", powerKw: 32 }]);

    expect(records).toEqual([{ Rack: "Rack 1", "Consumption (kW)": 32 }]);
    expect(Object.keys(records[0] ?? {})).toEqual(["Rack", "Consumption (kW)"]);
  });

  it("writes null where the CSV leaves a cell empty", () => {
    expect(toColumnRecords(COLUMNS, [{ name: "Rack 2", powerKw: undefined }])).toEqual([
      { Rack: "Rack 2", "Consumption (kW)": null },
    ]);
  });
});
