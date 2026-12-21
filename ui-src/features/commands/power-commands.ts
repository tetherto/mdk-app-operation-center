import { COMMANDS_OFF_MESSAGE, type CommandFeedback } from "@tetherto/mdk-react-devkit";
import { MdkFetchError } from "@tetherto/mdk-ui-foundation";

import { describeRequestError } from "../../lib/describe-request-error";

// The command routes answer 403 while `commandsEnabled` is off (the hosted demo).
const COMMANDS_DISABLED = 403;

/**
 * What an operator is told when a command fails. The devkit words a command
 * that went through (`describeCommandResult`); a refusal is this app's own
 * convention, so it is worded here.
 */
export const describeCommandError = (
  error: unknown,
  url: string,
  targetName: string,
): CommandFeedback => ({
  variant: "error",
  title: `Could not change ${targetName}`,
  description:
    error instanceof MdkFetchError && error.status === COMMANDS_DISABLED
      ? COMMANDS_OFF_MESSAGE
      : describeRequestError(error, url),
});
