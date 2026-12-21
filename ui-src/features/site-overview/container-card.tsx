import { ContainerCard as DevkitContainerCard } from "@tetherto/mdk-react-devkit";

import { Link, useNavigate } from "react-router";

import { containerDetailLink } from "../../app-routes";

import { PowerCommandControls } from "../commands/power-command-controls";

import type { ContainerCard as ContainerCardData } from "./container-card-shape";

type ContainerCardProps = { card: ContainerCardData };

/**
 * One container on Site Overview. The card is the devkit's; what is this app's
 * is where the title points and what goes in its controls slot.
 */
export const ContainerCard = ({ card }: ContainerCardProps) => {
  const navigate = useNavigate();
  const detailLink = containerDetailLink(card.id);

  return (
    <DevkitContainerCard
      card={card}
      href={detailLink}
      // The devkit carries no router, so it takes the anchor to render: this
      // keeps the title a client-side navigation rather than a page load.
      titleAs={({ className, children }) => (
        <Link className={className} to={detailLink} relative="path">
          {children}
        </Link>
      )}
      onOpen={() => void navigate(detailLink, { relative: "path" })}
      controls={
        <PowerCommandControls
          target={{ containerId: card.id }}
          targetName={card.name}
          supportedPowerModes={card.power.supportedModes}
          currentMode={card.power.mode}
          currentPct={card.power.pct}
        />
      }
    />
  );
};
