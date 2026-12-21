import { useLogAppBuild } from "../site-config/use-log-app-build";
import { SiteStatsStrip } from "./site-stats-strip";
import { useSitePower } from "./use-site-power";
import { useSiteSummary } from "./use-site-summary";

/**
 * The site totals, for the dashboard header's middle slot.
 *
 * The shell renders this inside the app's own `MdkAppProvider` and an error
 * boundary, so it reads the app's routes like any page and cannot take the
 * header down with it. It takes no props: the shell knows nothing about this
 * app's data, so the component fetches its own.
 *
 * It is also where the build table is logged from: the header is mounted for
 * as long as the app is on screen, whichever page that is.
 */
export const SiteHeaderStats = () => {
  useLogAppBuild();

  return <SiteStatsStrip summary={useSiteSummary()} power={useSitePower()} />;
};
