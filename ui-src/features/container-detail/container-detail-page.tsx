import {
  ContainerDetailTabs,
  ErrorCard,
  formatCount,
  type LayoutView,
  Spinner,
} from "@tetherto/mdk-react-devkit";

import type { Miner } from "../../api/contract";

import type { JSX } from "react";
import { Link, useNavigate, useParams } from "react-router";

import {
  CONTAINER_TABS,
  type ContainerTab,
  FROM_CONTAINER_DETAIL,
  isContainerTab,
} from "../../app-routes";

import { HostedDemoBanner } from "../../components/hosted-demo-banner";

import { Page } from "../../components/page";
import { VIEW_STATUS } from "../../lib/view-status";

import { ChartsTab } from "./charts-tab";

import { HeatmapTab } from "./heatmap-tab";

import { LayoutTab } from "./layout-tab";

import { PowerAdjustmentTab } from "./power-adjustment-tab";

import { LAYOUT_NOT_FOUND } from "./layout-shape";
import { useContainerLayout } from "./use-container-layout";

/**
 * The tabs Figma shows, in its order, each with what it draws. One table, so
 * the strip and the URL cannot come to disagree about what exists: a tab this
 * deployment cannot serve yet carries no `view` and the strip shows it off.
 */
const TABS: {
  tab: ContainerTab;
  label: string;
  view?: (layout: LayoutView<Miner>) => JSX.Element;
}[] = [
  { tab: CONTAINER_TABS.LAYOUT, label: "Layout", view: (layout) => <LayoutTab layout={layout} /> },
  {
    tab: CONTAINER_TABS.POWER_ADJUSTMENT,
    label: "Power Adjustment",
    view: (layout) => <PowerAdjustmentTab layout={layout} />,
  },
  { tab: CONTAINER_TABS.CHARTS, label: "Charts", view: (layout) => <ChartsTab layout={layout} /> },
  {
    tab: CONTAINER_TABS.HEATMAP,
    label: "Heatmap",
    view: (layout) => <HeatmapTab layout={layout} />,
  },
];

/**
 * The tab the URL asks for, if it is built: Layout for anything else, so a
 * link to a tab that ships later (`.../heatmap`) still shows a page.
 */
const readyTabOf = (tab: string | undefined): ContainerTab =>
  TABS.find((entry) => entry.view !== undefined && isContainerTab(tab) && entry.tab === tab)?.tab ??
  CONTAINER_TABS.LAYOUT;

/** What the container is, as the design's header line reads: "MicroBT WhatsMiner M56S · 702 miners". */
const metaOf = ({ container }: LayoutView<Miner>): string =>
  // `minerCount` is optional on the devkit's container: a layout can describe
  // racks it has no miner readings for. `toLayoutView` always counts them.
  `${container.model} · ${formatCount(container.minerCount ?? 0, "miner")}`;

/** One container: its layout, power adjustment, charts and heatmap, one tab each. */
export const ContainerDetailPage = () => {
  const { id = "", tab } = useParams();
  const navigate = useNavigate();
  const view = useContainerLayout(id);
  const activeTab = readyTabOf(tab);

  const handleTabChange = (next: string) => {
    if (isContainerTab(next)) {
      void navigate(FROM_CONTAINER_DETAIL.tab(id, next), { relative: "route", replace: true });
    }
  };

  const back = (
    <Link
      className="op-centre-lite-detail__back"
      to={FROM_CONTAINER_DETAIL.siteOverview}
      relative="route"
    >
      Site Overview
    </Link>
  );

  if (view.status !== VIEW_STATUS.READY) {
    return (
      <Page title={id} subtitle={back} className="op-centre-lite-detail">
        {view.status === VIEW_STATUS.LOADING ? <Spinner type="circle" /> : null}
        {view.status === LAYOUT_NOT_FOUND ? (
          <ErrorCard title="Container not found" error={`This site has no container "${id}".`} />
        ) : null}
        {view.status === VIEW_STATUS.ERROR ? (
          <ErrorCard title="Could not load the container" error={view.message} />
        ) : null}
      </Page>
    );
  }

  return (
    <Page
      title={view.layout.container.name}
      subtitle={back}
      actions={<span className="op-centre-lite-detail__meta">{metaOf(view.layout)}</span>}
      className="op-centre-lite-detail"
      demoNotice="page"
    >
      {/* Above the strip, not between it and the panel: the notice is about
          the page, not about whichever tab is open. */}
      <HostedDemoBanner />
      <ContainerDetailTabs
        className="op-centre-lite-tabs"
        activeTab={activeTab}
        onTabChange={handleTabChange}
        tabs={TABS.map(({ tab: id, label, view: draw }) => ({
          id,
          label,
          disabled: draw === undefined,
          content: draw?.(view.layout) ?? null,
        }))}
      />
    </Page>
  );
};
