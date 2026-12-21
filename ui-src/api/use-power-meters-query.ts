import { useMdkApp, useQuery } from "@tetherto/mdk-react-adapter";
import { mdkFetchParsed } from "@tetherto/mdk-ui-foundation";

import { powerMetersSchema } from "./contract";
import { QUERY_KEYS } from "./query-keys";
import { API_ROUTES } from "./routes";

const POWER_METERS_REFETCH_MS = 30_000;

/**
 * `GET /api/power-meters`, refreshed every 30 seconds. The header stats and the
 * Site Efficiency page share it, so the site's total is read once and the two
 * can never show different numbers under the same word.
 */
export const usePowerMetersQuery = () => {
  const { apiUrl } = useMdkApp();
  const url = apiUrl(API_ROUTES.POWER_METERS);
  const query = useQuery({
    queryKey: QUERY_KEYS.live("power-meters", url),
    queryFn: () => mdkFetchParsed(url, (body) => powerMetersSchema.parse(body)),
    refetchInterval: POWER_METERS_REFETCH_MS,
  });
  return { query, url };
};
