import {
  POWER_TARGET_KINDS,
  PowerCommandControls as DevkitPowerCommandControls,
  type PowerTarget,
} from "@tetherto/mdk-react-devkit";

import type { CommandTarget, PowerMode } from "../../api/contract";

import { useSiteConfig } from "../site-config/use-site-config";

import { usePowerCommand } from "./use-power-command";

type PowerCommandControlsProps = {
  target: CommandTarget;
  /** How the operator knows the target, e.g. "Container 1". */
  targetName: string;
  /** Only these modes are offered: vendors differ. */
  supportedPowerModes: PowerMode[];
  /** The target's mode now; null when its miners are mixed. */
  currentMode: PowerMode | null;
  /** The target's percentage now; null when mixed or unknown. */
  currentPct: number | null;
  className?: string;
  /** Offer "Set Power %" too; off where the page sets percentages elsewhere. Default on. */
  withPct?: boolean;
};

/** This app's command target, as the devkit names one. */
const toPowerTarget = (target: CommandTarget): PowerTarget =>
  "containerId" in target
    ? { kind: POWER_TARGET_KINDS.CONTAINER }
    : { kind: POWER_TARGET_KINDS.MINERS, minerIds: target.minerIds };

/**
 * The devkit's power controls, wired to this app's transport and site config.
 *
 * The devkit owns what the controls look like and when they refuse: it drops a
 * pending pick when they go disabled and re-checks before dispatching, neither
 * of which the copy this replaces did. What it cannot know is where a command
 * is posted and that this site answers `commandsEnabled` from `GET /api/config`.
 */
export const PowerCommandControls = ({
  target,
  targetName,
  supportedPowerModes,
  currentMode,
  currentPct,
  className,
  withPct = true,
}: PowerCommandControlsProps) => {
  const config = useSiteConfig();
  const command = usePowerCommand(targetName);

  return (
    <DevkitPowerCommandControls
      className={className}
      targetName={targetName}
      target={toPowerTarget(target)}
      supportedPowerModes={supportedPowerModes}
      currentMode={currentMode}
      currentPct={currentPct}
      withPct={withPct}
      commandsEnabled={config?.commandsEnabled}
      // The devkit hands `send` the target the confirmation named, but it
      // describes a container without saying which one, so this app's own
      // target goes through instead.
      command={{ sending: command.sending, send: (choice) => command.send(choice, target) }}
    />
  );
};
