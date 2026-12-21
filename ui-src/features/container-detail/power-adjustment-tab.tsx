import {
  Button,
  FALLBACK,
  formatCount,
  formatPercent,
  type LayoutSocket,
  type LayoutView,
  NO_SOCKET_SELECTED,
  placeMiner,
  POWER_TARGET_KINDS,
  type PowerCommand as DevkitPowerCommand,
  PowerAdjustmentPanel,
  SidePanel,
  type SocketFace,
  selectionNameOf,
  socketLabelOf,
  SocketLegend,
  usePowerAdjustment,
  usePowerSelection,
  Workbench,
} from "@tetherto/mdk-react-devkit";

import { type Miner, POWER_PCT_MAX } from "../../api/contract";

import { usePowerCommand } from "../commands/use-power-command";

import { useSiteConfig } from "../site-config/use-site-config";

import { exportSocketCsv } from "./socket-export";

/** Each miner's power percentage. */
const powerFaceOf = ({ miner }: LayoutSocket<Miner>): SocketFace | undefined =>
  miner === null
    ? undefined
    : { lines: [miner.powerPct === null ? FALLBACK : formatPercent(miner.powerPct)] };

type PowerAdjustmentTabProps = { layout: LayoutView<Miner> };

/** Pick miners on the socket grid and set their power percentage together. */
export const PowerAdjustmentTab = ({ layout }: PowerAdjustmentTabProps) => {
  const config = useSiteConfig();
  const selection = usePowerSelection(layout);
  const [only] = selection.miners;
  // What a toast calls the picked miners, the same wording the confirmation uses.
  const raw = usePowerCommand(selectionNameOf(selection.miners));

  // The devkit names the target with each send, carrying exactly the miner ids
  // the confirmation counted; this turns that into the shape our command route
  // takes.
  const command: DevkitPowerCommand = {
    sending: raw.sending,
    send: (choice, target) =>
      raw.send(
        choice,
        target.kind === POWER_TARGET_KINDS.MINERS
          ? { minerIds: target.minerIds }
          : { containerId: layout.container.id },
      ),
  };

  const adjustment = usePowerAdjustment(selection, {
    commandsEnabled: config?.commandsEnabled,
    // This site's contract, not the devkit's default: the design's control runs
    // to 200%, and a worker refuses a value its miners do not support.
    maxPct: POWER_PCT_MAX,
    command,
  });

  const placed = selection.miners.length === 1 ? placeMiner(layout, only?.id) : undefined;
  const subtitle =
    placed !== undefined
      ? socketLabelOf(placed)
      : selection.miners.length > 1
        ? formatCount(selection.miners.length, "socket")
        : NO_SOCKET_SELECTED;

  return (
    <div className="op-centre-lite-detail-body">
      <Workbench
        layout={layout}
        actions={
          <>
            <Button
              variant="secondary"
              disabled={selection.miners.length === selection.selectableCount}
              onClick={selection.onSelectAll}
            >
              Select All
            </Button>
            <Button
              variant="secondary"
              disabled={selection.miners.length === 0}
              onClick={selection.onClear}
            >
              Deselect All
            </Button>
          </>
        }
        legend={<SocketLegend stateCounts={layout.stateCounts} />}
        faceOf={powerFaceOf}
        isSelected={(miner) => selection.ids.has(miner.id)}
        onSelect={selection.onToggle}
        onExport={() => exportSocketCsv(layout)}
        onPrint={() => window.print()}
      />
      <SidePanel title={layout.container.name} subtitle={subtitle}>
        <PowerAdjustmentPanel selection={selection} adjustment={adjustment} layout={layout} />
      </SidePanel>
    </div>
  );
};
