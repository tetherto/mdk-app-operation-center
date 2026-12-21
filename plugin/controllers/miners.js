"use strict";

const { site } = require("../lib/site-source");

/** GET /api/miners: one page of miners, optionally filtered by container or search, in `sort` order. */
module.exports = async function miners(req) {
  const { containerId, search, page, pageSize, sort, direction } = req.query;
  return site.miners({ containerId, search, page, pageSize, sort, direction });
};
