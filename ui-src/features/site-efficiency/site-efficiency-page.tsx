import {
  Card,
  DISPLAY_FRACTION_DIGITS,
  EmptyState,
  ErrorCard,
  FALLBACK,
  formatFixed,
  Spinner,
  Typography,
  UNITS,
} from "@tetherto/mdk-react-devkit";

import { Page } from "../../components/page";
import { VIEW_STATUS } from "../../lib/view-status";

import { ConsumptionBreakdown } from "./consumption-breakdown";

import { MeterCard } from "./meter-card";
import {
  METERING_KINDS,
  type SiteEfficiencyView,
  type SiteMetering,
} from "./site-efficiency-shape";
import { useSiteEfficiency } from "./use-site-efficiency";

import { ValueWithUnit } from "./value-with-unit";

const formatEfficiencyValue = (wPerThs: number | undefined): string =>
  wPerThs === undefined ? FALLBACK : formatFixed(wPerThs, DISPLAY_FRACTION_DIGITS.EFFICIENCY);

const formatPowerValue = (powerMw: number | undefined): string =>
  powerMw === undefined ? FALLBACK : formatFixed(powerMw, DISPLAY_FRACTION_DIGITS.POWER_MW);

/**
 * Why the page has no meter readings to break down, naming the layout keys
 * that would give it some: the device ids are the operator's to set, and
 * nothing else on the page says where they come from.
 */
const emptyDescriptionOf = (metering: SiteMetering): string => {
  if (metering.kind === METERING_KINDS.NONE) {
    return "No power meter is mapped for this site. The site's own meter comes from siteMeterDeviceId in the layout config, and a container's from its meterDeviceId.";
  }
  if (metering.kind === METERING_KINDS.SITE_METER && !metering.reporting) {
    return `The site meter ${metering.meterId} reported no reading, and no container has a meter of its own (meterDeviceId in the layout config).`;
  }
  return "No container power meters. The site meter measures the whole site; a container's own meter comes from its meterDeviceId in the layout config.";
};

type KpiTileProps = { label: string; value: string; unit: string };

/** One headline number: its label, then the value large with its unit small beside it. */
const KpiTile = ({ label, value, unit }: KpiTileProps) => (
  <Card className="op-centre-lite-kpi-tile">
    <Card.Body>
      <Typography variant="secondary" className="op-centre-lite-kpi-tile__label">
        {label}
      </Typography>
      <ValueWithUnit value={value} unit={unit} className="op-centre-lite-kpi-tile__value" />
    </Card.Body>
  </Card>
);

/**
 * The two figures a visitor is most likely to mix up, in pairs: what the whole
 * site draws, which the header also shows, against what its miners alone
 * report, which the Dashboard charts and the per-miner tables show. On a
 * metered site the first is the larger of the two by the cooling.
 */
const SiteEfficiency = ({ view }: { view: SiteEfficiencyView }) => (
  <div className="op-centre-lite-site-efficiency">
    <div className="op-centre-lite-site-efficiency__kpis">
      <KpiTile
        label="Site efficiency"
        value={formatEfficiencyValue(view.siteEfficiencyWPerThs)}
        unit={UNITS.EFFICIENCY_W_PER_TH_S}
      />
      <KpiTile
        label="Miners efficiency"
        value={formatEfficiencyValue(view.minersEfficiencyWPerThs)}
        unit={UNITS.EFFICIENCY_W_PER_TH_S}
      />
      <KpiTile
        label="Site consumption"
        value={formatPowerValue(view.totalPowerMw)}
        unit={UNITS.POWER_MW}
      />
      <KpiTile
        label="Miners consumption"
        value={formatPowerValue(view.minersPowerMw)}
        unit={UNITS.POWER_MW}
      />
    </div>
    {/* Without meters the breakdown would be one "Not metered" slice at 100%. */}
    {view.meters.length === 0 ? (
      <EmptyState description={emptyDescriptionOf(view.metering)} image="simple" />
    ) : (
      <>
        <section className="op-centre-lite-site-efficiency__section">
          <Typography variant="heading3" className="op-centre-lite-site-efficiency__heading">
            Efficiency per power meter
          </Typography>
          <div className="op-centre-lite-site-efficiency__meters">
            {view.meters.map((meter) => (
              <MeterCard key={meter.id} meter={meter} />
            ))}
          </div>
        </section>
        <section className="op-centre-lite-site-efficiency__section">
          <Typography variant="heading3" className="op-centre-lite-site-efficiency__heading">
            Consumption breakdown
          </Typography>
          <ConsumptionBreakdown slices={view.breakdown} rows={view.breakdownRows} />
        </section>
      </>
    )}
  </div>
);

/** Site and miners efficiency, each power meter, and how consumption splits between them. */
export const SiteEfficiencyPage = () => {
  const query = useSiteEfficiency();

  return (
    <Page title="Site Efficiency">
      {query.status === VIEW_STATUS.LOADING ? <Spinner type="circle" /> : null}
      {query.status === VIEW_STATUS.ERROR ? (
        <ErrorCard title="Could not load the power meters" error={query.message} />
      ) : null}
      {query.status === VIEW_STATUS.READY ? <SiteEfficiency view={query.view} /> : null}
    </Page>
  );
};
