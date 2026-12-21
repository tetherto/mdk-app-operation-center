import { describe, expect, it } from "vitest";

import { displayContainerName } from "./container-name";

describe("displayContainerName", () => {
  it("reads a container named by its id as MOS shows it", () => {
    expect(displayContainerName("container-1")).toBe("Container 1");
    expect(displayContainerName("group-1")).toBe("Group 1");
    expect(displayContainerName("maintenance")).toBe("Maintenance");
  });

  it("leaves a name the operator wrote as written", () => {
    expect(displayContainerName("Container 1")).toBe("Container 1");
    expect(displayContainerName("Hall A-East")).toBe("Hall A-East");
  });
});
