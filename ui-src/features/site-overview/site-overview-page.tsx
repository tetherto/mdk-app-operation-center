import { ErrorCard, formatCount, Spinner } from "@tetherto/mdk-react-devkit";

import { Page } from "../../components/page";
import { VIEW_STATUS } from "../../lib/view-status";

import { ContainerCard } from "./container-card";

import { type ContainersView, useContainers } from "./use-containers";

const subtitleOf = (view: ContainersView): string | undefined => {
  if (view.status !== VIEW_STATUS.READY) return undefined;
  return `${formatCount(view.cards.length, "container")} · ${formatCount(view.minerCount, "miner")}`;
};

/** Every container as a card with its racks and miner status counts. */
export const SiteOverviewPage = () => {
  const view = useContainers();

  return (
    <Page title="Site Overview" subtitle={subtitleOf(view)}>
      {view.status === VIEW_STATUS.LOADING ? <Spinner type="circle" /> : null}
      {view.status === VIEW_STATUS.ERROR ? (
        <ErrorCard title="Could not load the containers" error={view.message} />
      ) : null}
      {view.status === VIEW_STATUS.READY ? (
        <div className="op-centre-lite-site-overview">
          {view.cards.map((card) => (
            <ContainerCard key={card.id} card={card} />
          ))}
        </div>
      ) : null}
    </Page>
  );
};
