import { createRequire } from "node:module";

import { describe, expect, it } from "vitest";

import { compareNumber, compareText } from "../features/explorer/explorer-sort";
import { MINER_SORT_FIELDS } from "./contract";

// The Explorer sorts its racks itself and lets the miners route sort the
// miners, so the UI and the plugin each have a natural comparator. These cases
// hold the two to one order, and pin that the route can sort by every field
// the contract lets a client ask for.
const load = createRequire(import.meta.url);
const order: unknown = load("../../plugin/lib/order.js");
const aggregate: unknown = load("../../plugin/lib/aggregate.js");

type Comparator = (a: string, b: string) => number;
type Order = { compareText: Comparator; compareNumber: (a: number, b: number) => number };
const isOrder = (value: unknown): value is Order =>
  typeof value === "object" &&
  value !== null &&
  "compareText" in value &&
  typeof value.compareText === "function";
if (!isOrder(order)) throw new Error("plugin/lib/order.js has an unexpected shape");

type Aggregate = { minerComparators: (topology: unknown) => Record<string, unknown> };
const isAggregate = (value: unknown): value is Aggregate =>
  typeof value === "object" &&
  value !== null &&
  "minerComparators" in value &&
  typeof value.minerComparators === "function";
if (!isAggregate(aggregate)) throw new Error("plugin/lib/aggregate.js has an unexpected shape");

/** Names from a real site, with the digits that plain string order gets wrong. */
const CASES: [string, string][] = [
  ["PDU 9-1", "PDU 16-4"],
  ["PDU 1-2", "PDU 1-10"],
  ["7", "13"],
  ["10.0.1.9", "10.0.1.10"],
  ["10.0.2.1", "10.0.10.1"],
  ["SN2", "SN37"],
  ["1-1-2", "1-1-11"],
];

const sign = (value: number) => Math.sign(value);

describe("natural order", () => {
  it.each(CASES)("puts %s before %s in the UI and in the plugin", (first, second) => {
    expect(sign(compareText(first, second))).toBe(-1);
    expect(sign(order.compareText(first, second))).toBe(-1);
    expect(sign(compareText(second, first))).toBe(1);
    expect(sign(order.compareText(second, first))).toBe(1);
  });

  it("calls a name equal to itself on both sides", () => {
    expect(compareText("PDU 1-1", "PDU 1-1")).toBe(0);
    expect(order.compareText("PDU 1-1", "PDU 1-1")).toBe(0);
  });

  it("orders numbers the same way on both sides", () => {
    expect([compareNumber(1, 2), order.compareNumber(1, 2)]).toEqual([-1, -1]);
    expect([compareNumber(2, 1), order.compareNumber(2, 1)]).toEqual([1, 1]);
    expect([compareNumber(2, 2), order.compareNumber(2, 2)]).toEqual([0, 0]);
  });
});

describe("the miners route", () => {
  it("can order by every sort field the contract offers", () => {
    const topology = { minerOrder: new Map<string, number>(), containerById: new Map() };

    expect(Object.keys(aggregate.minerComparators(topology)).sort()).toEqual(
      [...MINER_SORT_FIELDS].sort(),
    );
  });
});
