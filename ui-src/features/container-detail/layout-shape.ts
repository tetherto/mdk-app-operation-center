import {
  type LayoutView,
  socketPowerOf,
  socketStateCountsOf,
  socketStateOf,
  thsToPhs,
  toEfficiencyWPerThs,
  wToKw,
} from "@tetherto/mdk-react-devkit";
import { MdkFetchError } from "@tetherto/mdk-ui-foundation";

import type { ContainerLayout, Miner } from "../../api/contract";
import { displayContainerName } from "../../lib/container-name";

import { describeRequestError } from "../../lib/describe-request-error";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";

/*
 * The socket vocabulary -- states, labels, the readings a panel lists -- is the
 * devkit's. What is left in this file is the only part that is ours: turning
 * the shape `GET /api/containers/:id/layout` answers with into the shape the
 * grid takes, and saying what the page shows while that request is in flight
 * or refused.
 */

/** Shapes `GET /api/containers/:id/layout` for the container page. */
export const toLayoutView = ({ container, racks }: ContainerLayout): LayoutView<Miner> => {
  const rackViews = racks.map((rack) => ({
    id: rack.id,
    name: rack.name,
    sockets: rack.sockets.map(({ position, miner, currentA, enabled }) => ({
      position,
      state: socketStateOf(miner),
      power: socketPowerOf(enabled),
      currentA,
      miner,
    })),
  }));
  return {
    container: {
      id: container.id,
      name: displayContainerName(container.name),
      model: container.model,
      minerCount: rackViews
        .flatMap((rack) => rack.sockets)
        .filter((socket) => socket.miner !== null).length,
      hashratePhs: thsToPhs(container.hashrateThs),
      powerKw: wToKw(container.powerW),
      efficiencyWPerThs: toEfficiencyWPerThs(container.powerW, container.hashrateThs),
    },
    racks: rackViews,
    // The legend counts sockets per state; the devkit derives it rather than
    // asking every consumer's converter to count the same thing twice.
    stateCounts: socketStateCountsOf(rackViews),
  };
};

// The layout route answers 404 for a container the site does not have.
const UNKNOWN_CONTAINER = 404;

export const isUnknownContainer = (error: unknown): boolean =>
  error instanceof MdkFetchError && error.status === UNKNOWN_CONTAINER;

/** A fourth state only this view has: the id in the URL names no container. */
export const LAYOUT_NOT_FOUND = "not-found";

export type ContainerLayoutView =
  | LoadingView
  | { status: typeof LAYOUT_NOT_FOUND }
  | ErrorView
  | { status: typeof VIEW_STATUS.READY; layout: LayoutView<Miner> };

/**
 * What the page shows for the layout query. A layout already shown stays on a
 * failed background refetch; a 404 means the container does not exist, not
 * that the backend is down.
 */
export const toContainerLayoutView = (
  layout: LayoutView<Miner> | undefined,
  error: unknown,
  url: string,
): ContainerLayoutView => {
  if (layout !== undefined) return { status: VIEW_STATUS.READY, layout };
  if (isUnknownContainer(error)) return { status: LAYOUT_NOT_FOUND };
  if (error !== null && error !== undefined) {
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(error, url) };
  }
  return { status: VIEW_STATUS.LOADING };
};
