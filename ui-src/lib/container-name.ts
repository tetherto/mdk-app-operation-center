import { getContainerName } from "@tetherto/mdk-react-devkit";

/** A name that is a machine id rather than one an operator typed: lowercase words and digits joined by hyphens. */
const MACHINE_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * A container's name as the site shows it. A layout that names a container by
 * its id ("group-1", "maintenance") reads as MOS shows it ("Group 1",
 * "Maintenance"), through the devkit's `getContainerName`. A name the operator
 * wrote is left as written: the devkit's formatter lowercases everything after
 * the first letter of each part, so "Hall A-East" would become "Hall a East".
 */
export const displayContainerName = (name: string): string =>
  MACHINE_NAME.test(name) ? getContainerName(name) : name;
