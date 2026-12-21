import { useEffect } from "react";

import { useSiteConfig } from "./use-site-config";

/**
 * Once per page load, logs which build of the app the dashboard is running as
 * a console table — version, what it was installed from, and the fingerprint
 * of the `ui/` bundle being served (plugin/lib/build-info.js).
 *
 * It is the one question a deployed app cannot otherwise answer: the hosted
 * demo ran a bundle five weeks older than its own repo for a month, and
 * nothing on the page said so. The values come from the server, not from the
 * bundle, because `ui/` is committed and CI fails on any diff from a fresh
 * build: anything stamped in at build time would turn every PR red.
 *
 * Module-level, not per component: several components read the config, and the
 * table is about the page load, not about any one of them.
 */
let logged = false;

export const useLogAppBuild = (): void => {
  const config = useSiteConfig();

  useEffect(() => {
    if (logged || config === undefined) return;
    logged = true;
    const log = console.table ?? console.log;
    log.call(console, config.app);
  }, [config]);
};
