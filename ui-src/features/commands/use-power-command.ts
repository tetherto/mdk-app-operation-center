import { useMdkApp, useMutation, useQueryClient } from "@tetherto/mdk-react-adapter";
import {
  type CommandFeedback,
  describeCommandResult,
  type PowerChoice,
  useNotification,
} from "@tetherto/mdk-react-devkit";
import { mdkFetchParsed } from "@tetherto/mdk-ui-foundation";
import { useCallback, useEffect, useState } from "react";

import {
  type CommandTarget,
  commandResultSchema,
  powerModeCommandSchema,
  powerPctCommandSchema,
} from "../../api/contract";
import { LIVE_QUERY_KEY } from "../../api/query-keys";
import { API_ROUTES } from "../../api/routes";
import { describeCommandError } from "./power-commands";

// The plugin serves a fleet snapshot up to `snapshotTtlMs` old (5 s by default),
// and serves the stale one while it refreshes, so a read right after a command
// can show the old setting for up to ~6 s, and the first read past that can
// still be stale. Reads refetch a few more times across that window.
const FOLLOW_UP_REFETCH_MS = [3_000, 6_000, 9_000];

/** A JSON POST of a body already valid per its contract schema. */
const jsonPost = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export type PowerCommand = {
  send: (choice: PowerChoice, target: CommandTarget) => void;
  /** True while a command is on its way. */
  sending: boolean;
};

/**
 * Sends power mode and power % commands, tells the operator how many miners
 * took it, and refetches every read so the change shows.
 *
 * The target goes with each send rather than being fixed when the hook is
 * called: a selection drains as miners go offline and the layout refetches, so
 * a target captured earlier can name miners the confirmation no longer does.
 * The name stays a hook argument -- it is a property of the view, where the
 * target is a property of the command.
 */
export const usePowerCommand = (targetName: string): PowerCommand => {
  const { apiUrl } = useMdkApp();
  const queryClient = useQueryClient();
  const { notifySuccess, notifyInfo, notifyWarning, notifyError } = useNotification();
  // The pending follow-up refetches: a new command replaces them, unmounting drops them.
  const [followUps] = useState(() => new Set<ReturnType<typeof setTimeout>>());

  const clearFollowUps = useCallback(() => {
    for (const timer of followUps) clearTimeout(timer);
    followUps.clear();
  }, [followUps]);

  useEffect(() => clearFollowUps, [clearFollowUps]);

  const notify = ({ variant, title, description }: CommandFeedback) => {
    const show = {
      success: notifySuccess,
      info: notifyInfo,
      warning: notifyWarning,
      error: notifyError,
    }[variant];
    show(title, description);
  };

  const urlOf = (choice: PowerChoice) =>
    apiUrl(choice.kind === "mode" ? API_ROUTES.POWER_MODE : API_ROUTES.POWER_PCT);

  const mutation = useMutation({
    mutationFn: ({ choice, target }: { choice: PowerChoice; target: CommandTarget }) =>
      mdkFetchParsed(
        urlOf(choice),
        (body) => commandResultSchema.parse(body),
        jsonPost(
          choice.kind === "mode"
            ? powerModeCommandSchema.parse({ target, mode: choice.mode })
            : powerPctCommandSchema.parse({ target, pct: choice.pct }),
        ),
      ),
    onSuccess: (result, { choice }) => notify(describeCommandResult(result, targetName, choice)),
    onError: (error, { choice }) => notify(describeCommandError(error, urlOf(choice), targetName)),
    onSettled: () => {
      const refetch = () => void queryClient.invalidateQueries({ queryKey: LIVE_QUERY_KEY });
      refetch();
      for (const delayMs of FOLLOW_UP_REFETCH_MS) {
        const timer = setTimeout(() => {
          followUps.delete(timer);
          refetch();
        }, delayMs);
        followUps.add(timer);
      }
    },
  });

  const send = (choice: PowerChoice, target: CommandTarget) => {
    clearFollowUps();
    mutation.mutate({ choice, target });
  };

  return { send, sending: mutation.isPending };
};
