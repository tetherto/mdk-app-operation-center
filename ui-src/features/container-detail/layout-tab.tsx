import {
  DISPLAY_FRACTION_DIGITS,
  FALLBACK,
  formatFixed,
  type LayoutSocket,
  type LayoutView,
  layoutMetricsOf,
  MetricGrid,
  NO_SOCKET_SELECTED,
  PanelHint,
  PanelSection,
  SidePanel,
  type SocketFace,
  socketLabelOf,
  SocketLegend,
  UNITS,
  useSocketSelection,
  Workbench,
  wToKw,
} from "@tetherto/mdk-react-devkit";

import type { Miner } from "../../api/contract";

import { exportSocketCsv } from "./socket-export";

const currentLine = (currentA: number | null): string =>
  `${currentA === null ? FALLBACK : formatFixed(currentA, DISPLAY_FRACTION_DIGITS.CURRENT)} ${UNITS.AMPERE}`;

/**
 * The miner's power in kW and the socket's current from its PDU ("- A"
 * without a reading). An empty socket shows its current only when the PDU
 * reports one.
 */
const layoutFaceOf = ({ miner, currentA }: LayoutSocket<Miner>): SocketFace | undefined => {
  if (miner === null) return currentA === null ? undefined : { lines: [currentLine(currentA)] };
  return {
    lines: [
      `${formatFixed(wToKw(miner.powerW), DISPLAY_FRACTION_DIGITS.POWER_KW_SOCKET)} ${UNITS.POWER_KW}`,
      currentLine(currentA),
    ],
  };
};

type LayoutTabProps = { layout: LayoutView<Miner> };

/** The container's racks as columns of sockets, with the selected miner's readings beside them. */
export const LayoutTab = ({ layout }: LayoutTabProps) => {
  const selection = useSocketSelection(layout);
  const { selected } = selection;

  return (
    <div className="op-centre-lite-detail-body">
      <Workbench
        layout={layout}
        legend={<SocketLegend stateCounts={layout.stateCounts} />}
        faceOf={layoutFaceOf}
        isSelected={selection.isSelected}
        onSelect={selection.onSelect}
        // Both are the app's: the devkit builds the CSV text and nothing more,
        // and it drives no browser. Omit either and its button does not render.
        onExport={() => exportSocketCsv(layout)}
        onPrint={() => window.print()}
      />
      <SidePanel
        title={layout.container.name}
        subtitle={selected === undefined ? NO_SOCKET_SELECTED : socketLabelOf(selected)}
      >
        <PanelSection title="Miner Metrics">
          {selected === undefined ? (
            <PanelHint>Select a socket to see its miner.</PanelHint>
          ) : (
            <MetricGrid rows={layoutMetricsOf(selected.miner)} />
          )}
        </PanelSection>
      </SidePanel>
    </div>
  );
};
