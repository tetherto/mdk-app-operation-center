import { useMemo } from "react";

import { useContainersQuery } from "../../api/use-containers-query";
import { displayContainerName } from "../../lib/container-name";
import { describeRequestError } from "../../lib/describe-request-error";
import { type ErrorView, type LoadingView, VIEW_STATUS } from "../../lib/view-status";
import {
  type ContainerOption,
  type RackExplorerRow,
  toContainerOptions,
  toRackRows,
} from "./explorer-shape";

export type ExplorerContainersView =
  | LoadingView
  | ErrorView
  | {
      status: typeof VIEW_STATUS.READY;
      racks: RackExplorerRow[];
      containers: ContainerOption[];
      /** Container name by id, for the miners rows. */
      containerNames: ReadonlyMap<string, string>;
    };

/** The racks for the Racks tab, and the containers for the filter and the miners rows. */
export const useExplorerContainers = (): ExplorerContainersView => {
  const { query, url } = useContainersQuery();

  const shaped = useMemo(() => {
    if (query.data === undefined) return undefined;
    const { containers } = query.data;
    return {
      racks: toRackRows(containers),
      containers: toContainerOptions(containers),
      containerNames: new Map(containers.map((c) => [c.id, displayContainerName(c.name)])),
    };
  }, [query.data]);

  // A failed background refetch keeps the last good data; the error shows only
  // when there is nothing to show.
  if (shaped !== undefined) return { status: VIEW_STATUS.READY, ...shaped };
  if (query.isError)
    return { status: VIEW_STATUS.ERROR, message: describeRequestError(query.error, url) };
  return { status: VIEW_STATUS.LOADING };
};
