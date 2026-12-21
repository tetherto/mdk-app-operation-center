import {
  ErrorCard,
  HeaderConsumptionBox,
  HeaderEfficiencyBox,
  HeaderHashrateBox,
  HeaderMinersBox,
  HeaderStatsBar,
} from "@tetherto/mdk-react-devkit";

import { siteHeadlineOf } from "../site-efficiency/site-efficiency-shape";
import { VIEW_STATUS } from "../../lib/view-status";
import type { SiteSummaryView } from "./use-site-summary";
import type { SitePowerView } from "./use-site-power";

/**
 * Site-wide stats: miners, hashrate, consumption and efficiency. While loading,
 * every box renders `-`. The app reads no pools and passes no pool props, so
 * the miners and hashrate boxes leave out their pool row.
 *
 * The counts and the hashrate are the fleet's; consumption and efficiency are
 * the whole site's, meters included, since nothing in these two boxes narrows
 * them to the miners. They come from their own read, so the strip keeps its
 * counts when the meters fail rather than filling the gap with the miners' own
 * power, which is a different number under the same word.
 */
export const SiteStatsStrip = ({
  summary,
  power,
}: {
  summary: SiteSummaryView;
  power: SitePowerView;
}) => {
  if (summary.status === VIEW_STATUS.ERROR)
    return <ErrorCard title="Could not load the site summary" error={summary.message} />;
  const stats = summary.status === VIEW_STATUS.READY ? summary.stats : undefined;
  const site = power.status === VIEW_STATUS.READY ? siteHeadlineOf(power.totals) : undefined;

  return (
    <HeaderStatsBar>
      <HeaderMinersBox
        total={stats?.miners.total}
        appTotal={stats?.miners.total}
        online={stats?.miners.online}
        error={stats?.miners.error}
        offline={stats?.miners.offline}
      />
      <HeaderHashrateBox appPhs={stats?.hashratePhs} />
      <HeaderConsumptionBox valueMw={site?.consumptionMw} />
      <HeaderEfficiencyBox valueWthS={site?.efficiencyWPerThs} />
    </HeaderStatsBar>
  );
};
