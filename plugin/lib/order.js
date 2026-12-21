"use strict";

/**
 * Natural order for the names a site uses: "PDU 9-1" before "PDU 16-4", socket
 * "9" before "13", "10.0.1.9" before "10.0.1.10". Plain string order puts the
 * digits in the wrong place, which is what a rack list sorted as text looks
 * like. ui-src/features/explorer/explorer-sort.ts keeps the UI's copy; one set
 * of cases in api/explorer-order.test.ts holds both to the same order.
 */
const collator = new Intl.Collator("en", { numeric: true });

const compareText = (a, b) => collator.compare(a, b);

const compareNumber = (a, b) => {
  if (a === b) return 0;
  return a < b ? -1 : 1;
};

module.exports = { compareNumber, compareText };
