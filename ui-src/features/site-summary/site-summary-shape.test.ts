import { describe, expect, it } from "vitest";

import type { SiteSummary } from "../../api/contract";
import { toSiteStats } from "./site-summary-shape";

const createSummary = (overrides: Partial<SiteSummary> = {}): SiteSummary => ({
  miners: { total: 288, online: 279, error: 3, offline: 6 },
  hashrateThs: 56_000,
  powerW: 952_000,
  ...overrides,
});

describe("toSiteStats", () => {
  it("converts hashrate to PH/s", () => {
    expect(toSiteStats(createSummary()).hashratePhs).toBe(56);
    expect(toSiteStats(createSummary({ hashrateThs: 0 })).hashratePhs).toBe(0);
  });

  it("passes the miner counts through", () => {
    expect(toSiteStats(createSummary()).miners).toEqual({
      total: 288,
      online: 279,
      error: 3,
      offline: 6,
    });
  });
});
