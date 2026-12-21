import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterAll, describe, expect, it } from "vitest";

import { appBuildSchema } from "./contract";

// `installedFrom` reads the host project's install record, so these build the
// three shapes it can meet on disk: a checkout, an installed package, and a
// scoped one. What it answers goes on /api/config and into every operator's
// console, so the cases also pin that nothing private survives the trip.
const load = createRequire(import.meta.url);
const buildInfoModule: unknown = load("../../plugin/lib/build-info.js");

type BuildInfo = {
  readBuildInfo: (root: string) => unknown;
  installedFrom: (root: string) => string;
  describeResolved: (resolved: unknown) => string;
  CHECKOUT: string;
  LOCAL: string;
  UNKNOWN: string;
};
const isBuildInfo = (value: unknown): value is BuildInfo =>
  typeof value === "object" &&
  value !== null &&
  "installedFrom" in value &&
  typeof value.installedFrom === "function";
if (!isBuildInfo(buildInfoModule)) throw new Error("plugin/lib/build-info.js has an odd shape");
const { CHECKOUT, LOCAL, UNKNOWN, describeResolved, installedFrom, readBuildInfo } =
  buildInfoModule;

const scratch = mkdtempSync(path.join(tmpdir(), "op-centre-lite-build-info-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

let created = 0;
/** A package directory, optionally under a project that recorded `resolved` for it. */
const packageAt = (name: string, resolved?: string): string => {
  const project = path.join(scratch, `project-${++created}`);
  const root = path.join(project, "node_modules", name);
  mkdirSync(root, { recursive: true });
  writeFileSync(path.join(root, "package.json"), JSON.stringify({ name, version: "0.15.0" }));
  if (resolved !== undefined) {
    writeFileSync(
      path.join(project, "node_modules", ".package-lock.json"),
      JSON.stringify({ packages: { [`node_modules/${name}`]: { resolved } } }),
    );
  }
  return root;
};

describe("installedFrom", () => {
  it("says checkout when the package is its own repository", () => {
    const root = path.join(scratch, "checkout");
    mkdirSync(path.join(root, ".git"), { recursive: true });

    expect(installedFrom(root)).toBe(CHECKOUT);
  });

  it("reads what npm recorded for the package where it sits", () => {
    const root = packageAt(
      "op-centre-lite",
      "git+ssh://git@github.com/tetherto/the-app.git#v0.15.0",
    );

    expect(installedFrom(root)).toBe("tetherto/the-app#v0.15.0");
  });

  it("finds the record of a scoped package, one directory deeper", () => {
    const project = path.join(scratch, "scoped");
    const root = path.join(project, "node_modules", "@tetherto", "op-centre-lite");
    mkdirSync(root, { recursive: true });
    writeFileSync(
      path.join(project, "node_modules", ".package-lock.json"),
      JSON.stringify({
        packages: {
          "node_modules/@tetherto/op-centre-lite": {
            resolved: "git+ssh://git@github.com/tetherto/the-app.git#v0.15.0",
          },
        },
      }),
    );

    expect(installedFrom(root)).toBe("tetherto/the-app#v0.15.0");
  });

  it("says unknown when nothing recorded this package", () => {
    expect(installedFrom(packageAt("op-centre-lite"))).toBe(UNKNOWN);
    expect(installedFrom(packageAt("op-centre-lite", undefined))).toBe(UNKNOWN);
  });
});

describe("describeResolved", () => {
  it("keeps a git install's repository and ref, and nothing else", () => {
    expect(describeResolved("git+ssh://git@github.com/tetherto/the-app.git#abc1234")).toBe(
      "tetherto/the-app#abc1234",
    );
    expect(describeResolved("https://github.com/tetherto/the-app#v0.15.0")).toBe(
      "tetherto/the-app#v0.15.0",
    );
  });

  it("drops a credential npm recorded in the URL", () => {
    const withToken =
      "git+https://x-access-token:ghs_SUPERSECRETTOKEN@github.com/tetherto/the-app.git#abc1234";

    const described = describeResolved(withToken);

    expect(described).toBe("tetherto/the-app#abc1234");
    expect(described).not.toContain("ghs_");
    expect(described).not.toContain("x-access-token");
  });

  it("reduces a registry install to the registry, which its version already dates", () => {
    expect(
      describeResolved("https://registry.npmjs.org/op-centre-lite/-/op-centre-lite-0.15.0.tgz"),
    ).toBe("registry.npmjs.org");
    expect(
      describeResolved("https://user:pass@npm.example.com/op-centre-lite/-/x-0.15.0.tgz"),
    ).toBe("npm.example.com");
  });

  it("does not repeat a path from the host's filesystem", () => {
    expect(describeResolved("file:../..")).toBe(LOCAL);
    expect(describeResolved("file:/home/someone/work/op-centre-lite")).toBe(LOCAL);
  });

  it("says unknown for anything it cannot read", () => {
    expect(describeResolved(undefined)).toBe(UNKNOWN);
    expect(describeResolved("")).toBe(UNKNOWN);
    expect(describeResolved("not a url")).toBe(UNKNOWN);
    expect(describeResolved(42)).toBe(UNKNOWN);
  });
});

describe("readBuildInfo", () => {
  it("answers the contract's shape for an installed package", () => {
    const root = packageAt("op-centre-lite", "git+ssh://git@github.com/tetherto/the-app.git#v1");
    mkdirSync(path.join(root, "ui"), { recursive: true });
    writeFileSync(path.join(root, "ui", "index.js"), "// bundle");
    writeFileSync(path.join(root, "ui", "style.css"), "/* bundle */");

    const info = appBuildSchema.parse(readBuildInfo(root));

    expect(info).toMatchObject({ version: "0.15.0", installedFrom: "tetherto/the-app#v1" });
    expect(info.bundle).toMatch(/^[0-9a-f]{8}$/);
  });

  it("falls back to unknown for a package with no manifest and no bundle", () => {
    const root = path.join(scratch, "bare");
    mkdirSync(root, { recursive: true });

    expect(appBuildSchema.parse(readBuildInfo(root))).toEqual({
      version: UNKNOWN,
      installedFrom: UNKNOWN,
      bundle: UNKNOWN,
    });
  });
});
