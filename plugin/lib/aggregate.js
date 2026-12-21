"use strict";

const {
  MINER_STATUSES,
  MINERS_DEFAULT_PAGE_SIZE,
  MINERS_MAX_PAGE_SIZE,
  POWER_MODES,
} = require("./contract-limits");
const { compareNumber, compareText } = require("./order");
const { pduSocketKey } = require("./topology");

/**
 * The contract's read bodies from a topology (./topology.js) and a snapshot:
 * `{ ts, miners: Map<deviceId, Miner>, meters: Map<deviceId, { powerW, online }>,
 * envTempC: Map<containerId, number | null>, pduSockets: Map<containerId,
 * Map<pduSocketKey, { currentA, enabled }>> }` (no entry for a container
 * without a container device).
 * Pure: the worker site and the mock site both go through here, so their
 * totals, counts and shared values agree.
 */

function emptyStatusCounts() {
  return { offline: 0, error: 0, sleep: 0, low: 0, normal: 0, high: 0, empty: 0 };
}

/** The one value every item shares, or null when they differ or there are none. */
function sharedValue(values) {
  if (values.length === 0) return null;
  return values.every((value) => value === values[0]) ? values[0] : null;
}

/** Power modes every miner of the set accepts, in contract order. */
function commonPowerModes(miners) {
  if (miners.length === 0) return [];
  return POWER_MODES.filter((mode) => miners.every((m) => m.supportedPowerModes.includes(mode)));
}

function minersOf(snapshot, ids) {
  const miners = [];
  for (const id of ids) {
    const miner = snapshot.miners.get(id);
    if (miner !== undefined) miners.push(miner);
  }
  return miners;
}

function totals(miners) {
  const minerStatus = emptyStatusCounts();
  let hashrateThs = 0;
  let powerW = 0;
  for (const miner of miners) {
    hashrateThs += miner.hashrateThs;
    powerW += miner.powerW;
    minerStatus[miner.status] += 1;
  }
  return { hashrateThs, powerW, minerStatus };
}

function rackSummary(topology, snapshot, rack) {
  const result = totals(minersOf(snapshot, topology.minerIdsIn({ rackId: rack.id })));
  result.minerStatus.empty = rack.sockets.filter((socket) => socket.deviceId === null).length;
  return { id: rack.id, name: rack.name, containerId: rack.containerId, ...result };
}

function containerSummary(topology, snapshot, container) {
  const miners = minersOf(snapshot, container.minerIds);
  const racks = container.racks.map((rack) => rackSummary(topology, snapshot, rack));
  const result = totals(miners);
  result.minerStatus.empty = racks.reduce((sum, rack) => sum + rack.minerStatus.empty, 0);
  return {
    id: container.id,
    name: container.name,
    model: container.model,
    ...result,
    powerMode: sharedValue(miners.map((m) => m.powerMode)),
    powerPct: sharedValue(miners.map((m) => m.powerPct)),
    supportedPowerModes: commonPowerModes(miners),
    envTempC: snapshot.envTempC.get(container.id) ?? null,
    racks,
  };
}

function siteSummary(topology, snapshot) {
  const miners = minersOf(snapshot, topology.minerIds);
  const result = totals(miners);
  const { offline, error } = result.minerStatus;
  return {
    miners: { total: miners.length, online: miners.length - offline - error, error, offline },
    hashrateThs: result.hashrateThs,
    powerW: result.powerW,
  };
}

function containers(topology, snapshot) {
  return { containers: topology.containers.map((c) => containerSummary(topology, snapshot, c)) };
}

/** Null when the container does not exist. */
function containerLayout(topology, snapshot, id) {
  const container = topology.containerById.get(id);
  if (container === undefined) return null;
  const summary = containerSummary(topology, snapshot, container);
  return {
    container: {
      id: summary.id,
      name: summary.name,
      model: summary.model,
      hashrateThs: summary.hashrateThs,
      powerW: summary.powerW,
    },
    racks: container.racks.map((rack) => ({
      id: rack.id,
      name: rack.name,
      sockets: rack.sockets.map((socket) => {
        const reading =
          socket.pdu === null
            ? undefined
            : snapshot.pduSockets.get(container.id)?.get(pduSocketKey(socket.pdu, socket.socket));
        return {
          position: socket.position,
          miner: socket.deviceId === null ? null : (snapshot.miners.get(socket.deviceId) ?? null),
          currentA: reading === undefined ? null : reading.currentA,
          enabled: reading === undefined ? null : reading.enabled,
        };
      }),
    })),
  };
}

/**
 * The layout's site meter and its last reading, or null when the layout names
 * none. `online` false means the meter reported nothing (never collected, or
 * its pull failed), so the page can say "no reading" instead of showing 0 W as
 * if the site drew nothing.
 */
function siteMeter(topology, snapshot) {
  const id = topology.siteMeterDeviceId;
  if (id === null || id === undefined) return null;
  const reading = snapshot.meters.get(id);
  if (reading === undefined) return { id, powerW: 0, online: false };
  return { id, powerW: reading.powerW, online: reading.online !== false };
}

/**
 * The site's total consumption: the layout's site meter when it names one
 * (0 while that meter has no reading), else the container meters' sum.
 */
function siteMeterPowerW(meter, meters) {
  if (meter === null) return meters.reduce((sum, m) => sum + m.powerW, 0);
  return meter.powerW;
}

function powerMeters(topology, snapshot) {
  const meters = [];
  for (const container of topology.containers) {
    if (container.meterDeviceId === null) continue;
    const miners = minersOf(snapshot, container.minerIds);
    const reading = snapshot.meters.get(container.meterDeviceId);
    meters.push({
      id: container.meterDeviceId,
      name: container.meterDeviceId,
      containerId: container.id,
      powerW: reading === undefined ? 0 : reading.powerW,
      hashrateThs: totals(miners).hashrateThs,
      miners: miners.length,
    });
  }
  const site = totals(minersOf(snapshot, topology.minerIds));
  const meter = siteMeter(topology, snapshot);
  return {
    siteMeter: meter,
    siteMeterPowerW: siteMeterPowerW(meter, meters),
    minersPowerW: site.powerW,
    hashrateThs: site.hashrateThs,
    meters,
  };
}

/** A miner's W per TH/s; undefined while it reports no hashrate, as in the UI. */
const efficiencyOf = (miner) =>
  miner.hashrateThs > 0 ? miner.powerW / miner.hashrateThs : undefined;

/**
 * How each MINER_SORT_FIELDS value orders two miners, ascending. `position` is
 * the site's physical order (./topology.js builds it); `container` goes by the
 * name the table shows, not the id; `status` by the contract's own order.
 */
function minerComparators(topology) {
  const { minerOrder } = topology;
  const containerNameOf = (miner) =>
    topology.containerById.get(miner.containerId)?.name ?? miner.containerId;
  return {
    position: (a, b) => compareNumber(minerOrder.get(a.id) ?? 0, minerOrder.get(b.id) ?? 0),
    serial: (a, b) => compareText(a.serial, b.serial),
    ip: (a, b) => compareText(a.ip, b.ip),
    container: (a, b) => compareText(containerNameOf(a), containerNameOf(b)),
    status: (a, b) =>
      compareNumber(MINER_STATUSES.indexOf(a.status), MINER_STATUSES.indexOf(b.status)),
    efficiency: (a, b) => compareNumber(efficiencyOf(a), efficiencyOf(b)),
    hashrate: (a, b) => compareNumber(a.hashrateThs, b.hashrateThs),
    power: (a, b) => compareNumber(a.powerW, b.powerW),
  };
}

/**
 * Every matching miner in the asked-for order, so the page that follows is a
 * page of the whole fleet. A miner with no hashrate has no efficiency and goes
 * last whichever way that column points: an empty cell is not the most
 * efficient miner on the site. Ties keep the physical order, as `matches`
 * arrives in it.
 */
function sortMiners(matches, topology, sort, direction) {
  const compare = minerComparators(topology)[sort ?? "position"];
  if (compare === undefined) return matches;
  const sign = direction === "desc" ? -1 : 1;
  const sortable =
    sort === "efficiency" ? matches.filter((m) => efficiencyOf(m) !== undefined) : matches;
  const sorted = [...sortable].sort((a, b) => sign * compare(a, b));
  if (sortable.length === matches.length) return sorted;
  return [...sorted, ...matches.filter((m) => efficiencyOf(m) === undefined)];
}

/**
 * One page of miners, narrowed by container and a search over id, serial, IP
 * and position, then ordered by `sort`/`direction` (the site's physical order
 * by default) across every match before the page is cut.
 */
function miners(topology, snapshot, query) {
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(
    Math.max(query.pageSize ?? MINERS_DEFAULT_PAGE_SIZE, 1),
    MINERS_MAX_PAGE_SIZE,
  );
  const search = (query.search ?? "").trim().toLowerCase();
  const matches = minersOf(
    snapshot,
    topology.minerIdsIn({ containerId: query.containerId }),
  ).filter(
    (m) =>
      search === "" ||
      [m.id, m.serial, m.ip, m.position].some((field) => field.toLowerCase().includes(search)),
  );
  const ordered = sortMiners(matches, topology, query.sort, query.direction);
  return {
    items: ordered.slice((page - 1) * pageSize, page * pageSize),
    total: ordered.length,
    page,
    pageSize,
  };
}

module.exports = {
  commonPowerModes,
  containerLayout,
  containerSummary,
  containers,
  emptyStatusCounts,
  minerComparators,
  miners,
  minersOf,
  powerMeters,
  sharedValue,
  siteSummary,
  totals,
};
