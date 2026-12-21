import { describe, expect, it } from "vitest";

import type { RackExplorerRow } from "./explorer-shape";
import { columnSortOf, sortKey, sortRackRows, toMinerSort } from "./explorer-sort";

const createRackRow = (overrides: Partial<RackExplorerRow> = {}): RackExplorerRow => ({
  id: "rack-1-1",
  name: "PDU 1-1",
  containerId: "container-1",
  containerName: "Container 1",
  efficiencyWPerThs: 33.71,
  hashratePhs: 42.3,
  powerKw: 1426,
  ...overrides,
});

const named = (names: string[]) =>
  names.map((name) => createRackRow({ id: name, name, containerName: name }));

const asc = (columnId: string) => [{ id: columnId, desc: false }];
const desc = (columnId: string) => [{ id: columnId, desc: true }];

describe("columnSortOf", () => {
  it("names the column and which way it points", () => {
    expect(columnSortOf(asc("name"))).toEqual({ columnId: "name", direction: "asc" });
    expect(columnSortOf(desc("name"))).toEqual({ columnId: "name", direction: "desc" });
  });

  it("is undefined while the table sorts by no column", () => {
    expect(columnSortOf([])).toBeUndefined();
  });
});

describe("sortKey", () => {
  it("tells one sort from another, and from none", () => {
    expect(sortKey([])).toBe("");
    expect(sortKey(asc("name"))).not.toBe(sortKey(desc("name")));
    expect(sortKey(asc("name"))).not.toBe(sortKey(asc("powerKw")));
  });
});

describe("sortRackRows", () => {
  it("counts the numbers in a rack name as numbers, not as text", () => {
    const rows = named(["PDU 2-1", "PDU 16-4", "PDU 9-1", "PDU 10-2"]);

    expect(sortRackRows(rows, asc("name")).map((row) => row.name)).toEqual([
      "PDU 2-1",
      "PDU 9-1",
      "PDU 10-2",
      "PDU 16-4",
    ]);
    expect(sortRackRows(rows, desc("name"))[0]?.name).toBe("PDU 16-4");
  });

  it("orders every rack it is given, which is every rack the filter kept", () => {
    const rows = named(Array.from({ length: 64 }, (_, i) => `PDU ${i + 1}-1`));

    // The last of 64, not the highest of the first ten on screen.
    expect(sortRackRows(rows, desc("name"))[0]?.name).toBe("PDU 64-1");
  });

  it("sorts by container, efficiency, hash rate and consumption too", () => {
    const rows = [
      createRackRow({ id: "a", containerName: "Container 10", powerKw: 3 }),
      createRackRow({ id: "b", containerName: "Container 2", powerKw: 1 }),
    ];

    expect(sortRackRows(rows, asc("containerName")).map((row) => row.id)).toEqual(["b", "a"]);
    expect(sortRackRows(rows, asc("powerKw")).map((row) => row.id)).toEqual(["b", "a"]);
    expect(sortRackRows(rows, desc("powerKw")).map((row) => row.id)).toEqual(["a", "b"]);
  });

  it("puts a rack with no efficiency last whichever way the column points", () => {
    const rows = [
      createRackRow({ id: "idle", efficiencyWPerThs: undefined }),
      createRackRow({ id: "thirsty", efficiencyWPerThs: 40 }),
      createRackRow({ id: "lean", efficiencyWPerThs: 20 }),
    ];

    expect(sortRackRows(rows, asc("efficiencyWPerThs")).map((row) => row.id)).toEqual([
      "lean",
      "thirsty",
      "idle",
    ]);
    expect(sortRackRows(rows, desc("efficiencyWPerThs")).map((row) => row.id)).toEqual([
      "thirsty",
      "lean",
      "idle",
    ]);
  });

  it("leaves the rows alone with no sort, or one on a column it cannot order", () => {
    const rows = named(["PDU 3-1", "PDU 1-1"]);

    expect(sortRackRows(rows, []).map((row) => row.name)).toEqual(["PDU 3-1", "PDU 1-1"]);
    expect(sortRackRows(rows, asc("open")).map((row) => row.name)).toEqual(["PDU 3-1", "PDU 1-1"]);
  });
});

describe("toMinerSort", () => {
  it("names the miners route's field for each sortable column", () => {
    expect(toMinerSort(asc("serial"))).toEqual({ sort: "serial", direction: "asc" });
    expect(toMinerSort(desc("containerName"))).toEqual({ sort: "container", direction: "desc" });
    expect(toMinerSort(asc("efficiencyWPerThs"))).toEqual({ sort: "efficiency", direction: "asc" });
    expect(toMinerSort(asc("position"))).toEqual({ sort: "position", direction: "asc" });
  });

  it("asks for no sort with no sorted column, or one the route cannot order by", () => {
    expect(toMinerSort([])).toBeUndefined();
    expect(toMinerSort(asc("open"))).toBeUndefined();
  });
});
