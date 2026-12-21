import { MdkFetchError } from "@tetherto/mdk-ui-foundation";
import { describe, expect, it } from "vitest";

import { describeCommandError } from "./power-commands";

describe("describeCommandError", () => {
  it("explains a 403 as commands being off", () => {
    const error = new MdkFetchError(403, "Forbidden");

    expect(describeCommandError(error, "/api/commands/power-mode", "Container 1")).toEqual({
      variant: "error",
      title: "Could not change Container 1",
      description: "Commands are off on this site.",
    });
  });

  it("falls back to the request error otherwise", () => {
    const { description } = describeCommandError(new Error("boom"), "/x", "Container 1");

    expect(description).toBe("boom");
  });
});
