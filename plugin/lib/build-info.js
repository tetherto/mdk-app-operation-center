"use strict";

const { createHash } = require("node:crypto");
const { existsSync, readFileSync } = require("node:fs");
const path = require("node:path");

/**
 * Which build of this app a dashboard is actually running, served on
 * /api/config and logged by the UI as a console table.
 *
 * It is read at run time rather than stamped into the bundle at build time:
 * `ui/` is committed and CI rebuilds it and fails on any diff, so a build
 * timestamp or a commit baked into the bundle would turn every PR red.
 *
 * - `version` is the package's own, the one field every install path carries.
 * - `installedFrom` is where npm got this package, from what it recorded in
 *   the host project's `node_modules/.package-lock.json`: `owner/repo#ref`
 *   for an `mdk add app github:owner/repo#tag` install, the registry's host
 *   for a published one, "local" for a path install, "checkout" when the app
 *   is run from its own repository (the dev stack), and "unknown" when npm
 *   recorded nothing where this package sits (an unpacked tarball, say).
 *   Only those parts: this is served to every signed-in operator and logged
 *   to their console, and npm's raw `resolved` can carry a credential
 *   (`https://x-access-token:<token>@github.com/...`) or a local path.
 * - `bundle` fingerprints the UI the dashboard is being served, so a deployed
 *   app can be matched against a local build without trusting a version that
 *   never changes: `cat ui/index.js ui/style.css | shasum -a 256` locally,
 *   and compare the first 8 characters.
 */

const UNKNOWN = "unknown";
/** Not installed at all: the app is being run from its own repository. */
const CHECKOUT = "checkout";
/** Installed from a path on the host, whose location is the host's business. */
const LOCAL = "local";
const BUNDLE_FILES = ["index.js", "style.css"];
const BUNDLE_HASH_LENGTH = 8;
/** A git remote's path: exactly `owner/repo`, with or without the `.git` suffix. */
const GIT_REPO_PATH = /^\/?([^/]+)\/([^/]+?)(?:\.git)?$/;

const packageRoot = path.join(__dirname, "..", "..");

/** The package's own version; "unknown" when its manifest cannot be read. */
function versionOf(root) {
  try {
    const version = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")).version;
    return typeof version === "string" && version !== "" ? version : UNKNOWN;
  } catch {
    return UNKNOWN;
  }
}

/**
 * What to say about an npm `resolved` without repeating anything private: a
 * git install reduces to `owner/repo#ref`, a registry install to the
 * registry's host (its path only repeats the name and the version, which
 * `version` already carries), and a path install to "local". Credentials go
 * with the rest of the URL's authority, so a token in
 * `https://x-access-token:<token>@github.com/owner/repo` never leaves here.
 */
function describeResolved(resolved) {
  if (typeof resolved !== "string" || resolved === "") return UNKNOWN;
  if (resolved.startsWith("file:")) return LOCAL;
  let url;
  try {
    // npm prefixes a git remote with `git+`, which is not a URL scheme.
    url = new URL(resolved.replace(/^git\+/, ""));
  } catch {
    return UNKNOWN;
  }
  const ref = url.hash.slice(1);
  const repo = GIT_REPO_PATH.exec(url.pathname);
  if (repo !== null && ref !== "") return `${repo[1]}/${repo[2]}#${ref}`;
  return url.host === "" ? UNKNOWN : url.host;
}

/**
 * Where npm got this package, from what it recorded where the package is
 * installed. The entry is keyed by the path under the installing project,
 * which is this package's own directory: `<project>/node_modules/<name>`,
 * scoped names included.
 */
function installedFrom(root) {
  const nodeModules = path.dirname(root);
  const name = path.basename(root);
  // Run from a checkout rather than installed: `mdk run --dir dev` resolves
  // the app through its link, so it never sits under a node_modules at all.
  if (existsSync(path.join(root, ".git"))) return CHECKOUT;
  // A scoped package sits one level deeper: node_modules/@scope/name.
  const scoped = path.basename(nodeModules).startsWith("@");
  const lockDir = scoped ? path.dirname(nodeModules) : nodeModules;
  const key = scoped
    ? `node_modules/${path.basename(nodeModules)}/${name}`
    : `node_modules/${name}`;
  try {
    const lock = JSON.parse(readFileSync(path.join(lockDir, ".package-lock.json"), "utf8"));
    return describeResolved(lock.packages[key]?.resolved);
  } catch {
    return UNKNOWN;
  }
}

/** The served UI bundle's fingerprint; "unknown" when a file is missing. */
function bundleHash(root) {
  const hash = createHash("sha256");
  for (const file of BUNDLE_FILES) {
    try {
      hash.update(readFileSync(path.join(root, "ui", file)));
    } catch {
      return UNKNOWN;
    }
  }
  return hash.digest("hex").slice(0, BUNDLE_HASH_LENGTH);
}

/** Read once: none of it changes while the app runs. */
function readBuildInfo(root = packageRoot) {
  return {
    version: versionOf(root),
    installedFrom: installedFrom(root),
    bundle: bundleHash(root),
  };
}

module.exports = {
  CHECKOUT,
  describeResolved,
  installedFrom,
  LOCAL,
  readBuildInfo,
  buildInfo: readBuildInfo(),
  UNKNOWN,
};
