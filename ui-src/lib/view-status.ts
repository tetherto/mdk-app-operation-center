/**
 * The three states a data view is in, as every page switches on them: its read
 * is in flight, it failed, or there is something to show. One vocabulary with
 * one home, like the contract's own `POWER_MODES` and `MINER_STATUSES`, so the
 * states a page can branch on are listed somewhere rather than spelled out
 * afresh at each `status ===`.
 */
export const VIEW_STATUS = {
  LOADING: "loading",
  ERROR: "error",
  READY: "ready",
} as const;

export type ViewStatus = (typeof VIEW_STATUS)[keyof typeof VIEW_STATUS];

/** A view that failed, with the message its page shows. */
export type ErrorView = { status: typeof VIEW_STATUS.ERROR; message: string };

/** A view whose read is still in flight. */
export type LoadingView = { status: typeof VIEW_STATUS.LOADING };
