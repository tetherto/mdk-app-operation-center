import { useMdkApp as q, useQuery as Se, useQueryClient as Xs, useMutation as qs, MDK_APP_PANEL_SLOT as Qs, defineMdkApp as ei } from "@tetherto/mdk-react-adapter";
import { ExportIcon as ti, Typography as fe, ErrorCard as G, Loader as xr, LineChartCard as ni, TIME as rt, DISPLAY_FRACTION_DIGITS as Z, thsToPhs as he, CHART_COLORS as Ft, UNITS as N, formatFixed as M, roundTo as ri, formatMinMaxAvg as oi, computeStats as si, wToMw as jt, DateRangePicker as ii, Select as an, SelectTrigger as cn, SelectValue as un, SelectContent as ln, SelectItem as Ve, COMMANDS_OFF_MESSAGE as ai, useNotification as Hr, describeCommandResult as ci, PowerCommandControls as ui, POWER_TARGET_KINDS as Ut, SOCKET_CSV_COLUMNS as li, socketRowsOf as di, socketCsvFileName as fi, minerNameOf as Kr, useHeatmap as hi, useSocketSelection as Br, Workbench as dn, HeatScaleLegend as pi, HEATMAP_METRICS as Vr, HEATMAP_METRIC_SPECS as mi, SidePanel as fn, NO_SOCKET_SELECTED as hn, PanelSection as We, PanelHint as Yr, Button as Wt, MetricGrid as Jr, heatmapMetricsOf as _i, FALLBACK as ge, socketLabelOf as pn, SocketLegend as Gr, layoutMetricsOf as gi, wToKw as se, usePowerSelection as vi, selectionNameOf as wi, usePowerAdjustment as bi, placeMiner as yi, formatCount as pt, PowerAdjustmentPanel as Ei, formatPercent as Si, getContainerName as Oi, socketPowerOf as Ii, socketStateOf as Ti, socketStateCountsOf as ki, toEfficiencyWPerThs as pe, Spinner as Qe, ContainerDetailTabs as Ri, Pagination as Pi, Input as Ni, ExportButton as Ci, DataTable as Xr, SOCKET_STATE_LABELS as qr, formatEfficiency as Qr, formatHashrateThs as Ai, formatPowerW as $i, formatHashratePhs as eo, formatPowerKw as to, Tabs as zi, TabsList as Mi, TabsTrigger as Ln, TabsContent as Fn, Card as Re, EmptyState as Di, ContainerCard as Zi, HeaderStatsBar as Li, HeaderMinersBox as Fi, HeaderHashrateBox as ji, HeaderConsumptionBox as Ui, HeaderEfficiencyBox as Wi, SingleStatCard as ot, ContainerWidgetsNavIcon as xi } from "@tetherto/mdk-react-devkit";
import { generatePath as no, useParams as Hi, useNavigate as mn, Link as ro, useSearchParams as Ki } from "react-router";
import { jsx as d, jsxs as v, Fragment as yt } from "react/jsx-runtime";
import { mdkFetchParsed as ue, ONE_DAY_MS as oo, MdkParseError as Bi, MdkFetchError as Ne, downloadText as so, toCsvColumns as io, authStore as Vi, csvNumber as Ce, downloadJson as Yi } from "@tetherto/mdk-ui-foundation";
import { useMemo as le, useState as K, useEffect as Et, useCallback as ao, useLayoutEffect as Ji, useReducer as Gi } from "react";
const re = {
  DASHBOARD: "",
  SITE_OVERVIEW: "site-overview",
  SITE_EFFICIENCY: "site-efficiency",
  EXPLORER: "explorer",
  CONTAINER_DETAIL: "explorer/containers/:id/:tab?"
}, co = (e) => `../${no(re.CONTAINER_DETAIL, { id: e })}`, Pe = {
  LAYOUT: "layout",
  POWER_ADJUSTMENT: "power-adjustment",
  CHARTS: "charts",
  HEATMAP: "heatmap"
}, Xi = Object.values(Pe), uo = (e) => e !== void 0 && Xi.includes(e), jn = {
  explorer: `../${re.EXPLORER}`,
  siteOverview: `../${re.SITE_OVERVIEW}`,
  tab: (e, t) => `../${no(re.CONTAINER_DETAIL, { id: e, tab: t })}`
};
function xt(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function Un(e, t = "|") {
  return e.map((n) => mo(n)).join(t);
}
function Ht(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
class qi {
  constructor(t) {
    this._getter = t, this._value = void 0;
  }
  get value() {
    const t = this._getter;
    return t !== void 0 && (this._value = t(), this._getter = void 0), this._value;
  }
}
function St(e) {
  return new qi(e);
}
function Qi(e) {
  return e == null;
}
function _n(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function ea(e, t) {
  const n = e / t, r = Math.round(n), o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
function ve(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function gn(e) {
  const t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function ae(e) {
  return gn(e._zod.def) ?? e._zod.def.shape;
}
function lo(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      const r = n();
      return ve(this, t, r), r;
    },
    enumerable: !0,
    configurable: !0
  });
}
function fo(e, t, n) {
  t in e ? ve(e, t, n) : e[t] = n;
}
function Ee(e, t, n, r) {
  const o = ae(t);
  for (const s of n) {
    const i = Object.getOwnPropertyDescriptor(o, s);
    i.enumerable && (i.get ? lo(e, s, () => {
      const a = t._zod.def.shape[s];
      return r ? r(a, s) : a;
    }) : fo(e, s, r ? r(i.value, s) : i.value));
  }
}
function ta(e, t) {
  for (const n of Reflect.ownKeys(t)) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? lo(e, n, () => t[n]) : fo(e, n, r.value));
  }
}
function H(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function na(e) {
  return JSON.stringify(e);
}
function ra(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const ho = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Ye(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const oa = /* @__PURE__ */ St(() => {
  if (X.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Je(e) {
  if (Ye(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(Ye(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function po(e) {
  return Je(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const sa = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ae(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function we(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function g(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function mo(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function ia(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
const _o = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, aa = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function ca(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = {};
  return Ee(s, e, Ot(e, t)), we(e, H(n, { shape: s, checks: [] }));
}
function Ot(e, t) {
  const n = ae(e), r = [];
  for (const o of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, o)?.enumerable)
      throw new Error(`Unrecognized key: "${String(o)}"`);
    t[o] && r.push(o);
  }
  return r;
}
function ua(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = new Set(Ot(e, t)), i = {};
  return Ee(i, e, Reflect.ownKeys(ae(e)).filter((a) => !s.has(a))), we(e, H(n, { shape: i, checks: [] }));
}
function la(e, t) {
  if (!Je(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const o = ae(e);
    for (const s of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(o, s) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return we(e, H(e._zod.def, { shape: go(e, t) }));
}
function go(e, t) {
  const n = {};
  return Ee(n, e, Reflect.ownKeys(ae(e))), ta(n, t), n;
}
function da(e, t) {
  if (!Je(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return we(e, H(e._zod.def, { shape: go(e, t) }));
}
function fa(e, t) {
  if (!t?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = {};
  Ee(n, e, Reflect.ownKeys(ae(e))), Ee(n, t, Reflect.ownKeys(ae(t)));
  const r = H(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return we(e, r);
}
function Wn(e, t, n, r = "partial") {
  const s = t._zod.def.checks;
  if (s && s.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  const a = n ? new Set(Ot(t, n)) : void 0, c = {};
  return Ee(c, t, Reflect.ownKeys(ae(t)), e && ((u, l) => a && !a.has(l) ? u : new e({ type: "optional", innerType: u }))), we(t, H(t._zod.def, { shape: c, checks: [] }));
}
function ha(e, t, n) {
  const r = n ? new Set(Ot(t, n)) : void 0, o = {};
  return Ee(o, t, Reflect.ownKeys(ae(t)), (s, i) => (
    // overwrite with non-optional
    r && !r.has(i) ? s : new e({ type: "nonoptional", innerType: s })
  )), we(t, H(t._zod.def, { shape: o }));
}
function oe(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function pa(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function vo(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function je(e) {
  return typeof e == "string" ? e : e?.message;
}
function xn(e) {
  const t = [];
  for (const n of e ?? []) {
    const r = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(r.check))
      break;
    const o = r.maximum ?? r.length ?? r.size;
    o >= 0 && t.push([o, n]);
  }
  return t;
}
function Kt(e, t, n) {
  var r;
  for (let o = t; o < e.length; o++)
    (r = e[o]).schema ?? (r.schema = n);
}
function Ze(e, t, n) {
  var r;
  const o = e.inst?._zod?.traits;
  o?.has("$ZodType") && (o.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
  const s = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, i = e.message ? e.message : je(e.inst?._zod.def?.error?.(e)) ?? je(s?.(e)) ?? je(t?.error?.(e)) ?? je(n.customError?.(e)) ?? je(n.localeError?.(e)) ?? "Invalid input", a = {};
  for (const c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (a[c] = e[c]);
  return a.path ?? (a.path = []), a.message = i, t?.reportInput && (a.input = e.input), a;
}
const ma = /[\uD800-\uDBFF]/;
function vn(e) {
  const t = e.length;
  if (!ma.test(e))
    return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function wn(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function _a(e) {
  const t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null)
        return "null";
      if (Array.isArray(e))
        return "array";
      const n = e;
      if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
        return n.constructor.name;
    }
  }
  return t;
}
function Ge(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
function ga(e, t) {
  for (const n in t) {
    const r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : va(e, n, r.value);
  }
}
function me(e, t, n, r = !0) {
  return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function wo(e, t, n) {
  return me(e, t, n, !1);
}
function bo(e, t) {
  for (const n in e) {
    const r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return me(this, n, r(this));
      },
      set(o) {
        me(this, n, o);
      }
    });
  }
  return t;
}
function va(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : me(this, t, n.bind(this));
    },
    set(r) {
      me(this, t, r);
    }
  });
}
function wa(e, t) {
  const n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
let Rt, de = !1;
const ba = {
  configurable: !0,
  get() {
    de = !0;
  }
};
function O(e, t, n) {
  const r = Object.getPrototypeOf(e._zod);
  if (t in r && Rt !== e._zod) {
    Rt = void 0;
    return;
  }
  Rt = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, ba);
      const o = de;
      de = !1;
      try {
        const s = n(this);
        return de ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: s }), de = de || o, s;
      } catch (s) {
        throw delete this[t], de = de || o, s;
      }
    },
    set(o) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: o });
    }
  });
}
function ya(e, t, n, r) {
  const o = wa(e, t);
  o && Object.defineProperty(o, t, {
    configurable: !0,
    get() {
      const s = { configurable: !0, writable: !0, enumerable: r, value: void 0 };
      return Object.defineProperty(this, t, s), s.value = n(this), Object.defineProperty(this, t, s), s.value;
    },
    set(s) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, enumerable: r, value: s });
    }
  });
}
const Ea = "~constantCatch";
function Sa(e) {
  const t = () => e;
  return t[Ea] = !0, t;
}
var Hn;
const Pt = { value: void 0, enumerable: !1 };
let Kn = "captureStackTrace" in Error ? Error : null;
function Oa(e) {
  const t = Kn;
  if (t) {
    const n = t.stackTraceLimit;
    if (typeof n == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Kn = null, new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function f(e, t, n, r) {
  const o = {};
  function s(m) {
    this.def = m, this.constr = h, this.traits = /* @__PURE__ */ new Set();
  }
  s.prototype = o;
  const i = n, a = i && /* @__PURE__ */ new WeakSet();
  function c(m, p) {
    if (m._zod) {
      if (m._zod.traits.has(e))
        return;
    } else {
      Pt.value = new s(p);
      try {
        Object.defineProperty(m, "_zod", Pt);
      } finally {
        Pt.value = void 0;
      }
    }
    if (m._zod.traits.add(e), t(m, p), a) {
      const w = Object.getPrototypeOf(m), y = m._zod.constr.prototype;
      let k = w;
      for (; k && k !== y; )
        k = Object.getPrototypeOf(k);
      const B = k ?? w;
      a.has(B) || (a.add(B), ga(B, i));
    }
    const _ = h.prototype;
    for (const w in _)
      Object.prototype.hasOwnProperty.call(_, w) && (w in m || (m[w] = _[w].bind(m)));
  }
  const u = r?.Parent ?? Object;
  class l extends u {
  }
  Object.defineProperty(l, "name", { value: e });
  function h(m) {
    const p = r?.Parent ? Oa(l) : this;
    c(p, m);
    const _ = p._zod.deferred;
    if (_) {
      for (const y of _)
        y();
      p._zod.deferred = void 0;
    }
    const w = globalThis.__zod_globalConfig?.postProcessor;
    return w && w(p), p;
  }
  return Object.defineProperty(h, "init", { value: c }), Object.defineProperty(h, Symbol.hasInstance, {
    value: (m) => r?.Parent && m instanceof r.Parent ? !0 : m?._zod?.traits?.has(e)
  }), Object.defineProperty(h, "name", { value: e }), h;
}
class ye extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class yo extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(Hn = globalThis).__zod_globalConfig ?? (Hn.__zod_globalConfig = {});
const X = globalThis.__zod_globalConfig;
function be(e) {
  return e && Object.assign(X, e), X;
}
function Ia() {
  const e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Ht, 2)), e.message;
}
function Ta(e) {
  this._zod.message = e;
}
const ka = {
  get: Ia,
  set: Ta,
  enumerable: !0,
  configurable: !0
}, Nt = { value: void 0, enumerable: !1 }, Bn = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Ra = (e, t) => {
  e.name = "$ZodError", Nt.value = t, Object.defineProperty(e, "issues", Nt), Nt.value = void 0, Object.defineProperty(e, "message", ka);
  const n = Object.getPrototypeOf(e);
  Bn.has(n) || (Bn.add(n), Object.defineProperty(n, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = () => this.message;
      return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 });
    }
  }));
}, Pa = f("$ZodError", Ra);
function Na(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t];
}
function Ca(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? Na(n, o.path[0], () => []).push(t(o)) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function Aa(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (o, s = []) => {
    for (const i of o.issues)
      if (i.code === "invalid_union" && i.errors.length)
        i.errors.map((a) => r({ issues: a }, [...s, ...i.path]));
      else if (i.code === "invalid_key")
        r({ issues: i.issues }, [...s, ...i.path]);
      else if (i.code === "invalid_element")
        r({ issues: i.issues }, [...s, ...i.path]);
      else {
        const a = [...s, ...i.path];
        if (a.length === 0)
          n._errors.push(t(i));
        else {
          let c = n, u = 0;
          for (; u < a.length; ) {
            const l = a[u], h = u === a.length - 1;
            if (l === "_errors") {
              h && c._errors.push(t(i)), u++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(c, l) || Object.defineProperty(c, l, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            const m = c[l];
            h && m._errors.push(t(i)), c = m, u++;
          }
        }
      }
  };
  return r(e), n;
}
function It(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
const bn = (e) => {
  const t = (n, r, o, s) => {
    const i = o ? { ...o, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, i);
    if (a instanceof Promise)
      throw new ye();
    if (a.issues.length) {
      const c = new (s?.Err ?? e)(a.issues.map((u) => Ze(u, i, be())));
      throw ho(c, s?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
}, yn = (e) => {
  const t = async (n, r, o, s) => {
    const i = o ? { ...o, async: !0 } : { async: !0 };
    let a = n._zod.run({ value: r, issues: [] }, i);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      const c = new (s?.Err ?? e)(a.issues.map((u) => Ze(u, i, be())));
      throw ho(c, s?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
}, En = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise)
    throw new ye();
  return s.issues.length ? Eo(e, s.issues, o) : { success: !0, data: s.value };
};
function Eo(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return r || (r = new e(t.map((o) => Ze(o, n, be()))), t = void 0, n = void 0), r;
    },
    set error(o) {
      r = o, t = void 0, n = void 0;
    }
  };
}
const Sn = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, o);
  return s instanceof Promise && (s = await s), s.issues.length ? Eo(e, s.issues, o) : { success: !0, data: s.value };
}, $a = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), za = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Ma = ((e, t, n) => {
  const r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== $a)
      return !0;
    if (r.definite === !0 && n === void 0)
      return !1;
  }
  return Da(e, t, n);
});
function Da(e, t, n) {
  const r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, o = e._zod.bag.fallbackRun;
  let s;
  if (o ? (r[za] = !0, s = o({ value: t, issues: [] }, r)) : s = e._zod.run({ value: t, issues: [] }, r), s instanceof Promise)
    throw new ye();
  return s.issues.length === 0;
}
const Za = async (e, t, n) => {
  const r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
  let o = e._zod.run({ value: t, issues: [] }, r);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, La = (e) => {
  const t = bn(e), n = (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return t(r, o, a, It(n, i));
  };
  return n;
}, Fa = (e) => {
  const t = bn(e), n = (r, o, s, i) => t(r, o, s, It(n, i));
  return n;
}, ja = (e) => {
  const t = yn(e), n = async (r, o, s, i) => {
    const a = s ? { ...s, direction: "backward" } : { direction: "backward" };
    return await t(r, o, a, It(n, i));
  };
  return n;
}, Ua = (e) => {
  const t = yn(e), n = async (r, o, s, i) => await t(r, o, s, It(n, i));
  return n;
}, Wa = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return En(e)(t, n, o);
}, xa = (e) => (t, n, r) => En(e)(t, n, r), Ha = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Sn(e)(t, n, o);
}, Ka = (e) => async (t, n, r) => Sn(e)(t, n, r), Ba = /^[cC][0-9a-z]{6,}$/, Va = /^[0-9a-z]+$/, Ya = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Ja = /^[0-9a-vA-V]{20}$/, Ga = /^[A-Za-z0-9]{27}$/, Xa = /^[a-zA-Z0-9_-]{21}$/;
function qa(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
const Qa = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, ec = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Vn = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, tc = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, nc = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function rc() {
  return new RegExp(nc, "u");
}
const oc = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, sc = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, ic = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, ac = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, cc = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, uc = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, lc = /^https?$/, dc = /^\+[1-9]\d{6,14}$/, So = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function fc(e) {
  return new RegExp(`^${e}$`);
}
const hc = /* @__PURE__ */ fc(So);
function Bt(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function pc(e) {
  return new RegExp(`^${Bt(e)}$`);
}
function mc(e) {
  const t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const n = `${Bt({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${Bt({ precision: e.precision })}` : n;
  return new RegExp(`^${So}T(?:${r})$`);
}
const _c = /^[\s\S]{0,}$/, gc = /^-?\d+(?:\.\d+)?$/, vc = /^(?:true|false)$/i, wc = /^[^A-Z]*$/, bc = /^[^a-z]*$/, W = /* @__PURE__ */ f("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), On = (e) => {
  const t = e.value;
  return !Qi(t) && t.length !== void 0;
}, mt = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Oo = /* @__PURE__ */ f("$ZodCheckLessThan", (e, t) => {
  W.init(e, t);
  const n = mt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: mt[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Io = /* @__PURE__ */ f("$ZodCheckGreaterThan", (e, t) => {
  W.init(e, t);
  const n = mt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: mt[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), yc = /* @__PURE__ */ f("$ZodCheckMultipleOf", (e, t) => {
  W.init(e, t), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      t.value !== BigInt(0) && n.value % t.value === BigInt(0)
    ) : ea(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ec = /* @__PURE__ */ f("$ZodCheckNumberFormat", (e, t) => {
  W.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [o, s] = _o[t.format];
  e._zod.check = (i) => {
    const a = i.value;
    if (n) {
      if (!Number.isInteger(a)) {
        i.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? i.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : i.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    a < o && i.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > s && i.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Sc = /* @__PURE__ */ f("$ZodCheckMaxLength", (e, t) => {
  var n;
  W.init(e, t), (n = e._zod.def).when ?? (n.when = On), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s > t.maximum ? vn(o) : s) <= t.maximum)
      return;
    const a = wn(o);
    r.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Oc = /* @__PURE__ */ f("$ZodCheckMinLength", (e, t) => {
  var n;
  W.init(e, t), (n = e._zod.def).when ?? (n.when = On), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if ((typeof o == "string" && s >= t.minimum && s < t.minimum * 2 ? vn(o) : s) >= t.minimum)
      return;
    const a = wn(o);
    r.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ic = /* @__PURE__ */ f("$ZodCheckLengthEquals", (e, t) => {
  var n;
  W.init(e, t), (n = e._zod.def).when ?? (n.when = On), e._zod.check = (r) => {
    const o = r.value, s = o.length, i = typeof o == "string" && s >= t.length && s <= t.length * 2 ? vn(o) : s;
    if (i === t.length)
      return;
    const a = wn(o), c = i > t.length;
    r.issues.push({
      origin: a,
      ...c ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Tt = /* @__PURE__ */ f("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  W.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), Tc = /* @__PURE__ */ f("$ZodCheckRegex", (e, t) => {
  Tt.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), kc = /* @__PURE__ */ f("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = wc), Tt.init(e, t);
}), Rc = /* @__PURE__ */ f("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = bc), Tt.init(e, t);
}), Pc = /* @__PURE__ */ f("$ZodCheckIncludes", (e, t) => {
  W.init(e, t);
  const n = Ae(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n);
  t.pattern = r, e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Nc = /* @__PURE__ */ f("$ZodCheckStartsWith", (e, t) => {
  W.init(e, t);
  const n = new RegExp(`^${Ae(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Cc = /* @__PURE__ */ f("$ZodCheckEndsWith", (e, t) => {
  W.init(e, t);
  const n = new RegExp(`.*${Ae(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ac = /* @__PURE__ */ f("$ZodCheckOverwrite", (e, t) => {
  W.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class $c {
  constructor(t = [], n = {}) {
    this.content = [], this.indent = 0, this.args = t, this.closed = n;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(t) {
    this.indent += 1;
    try {
      t(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const r = t.split(`
`).filter((i) => i), o = Math.min(...r.map((i) => i.length - i.trimStart().length)), s = r.map((i) => i.slice(o)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of s)
      this.content.push(i);
  }
  compile() {
    const t = Function, n = this?.content ?? [""];
    return new t(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
  }
}
const zc = {
  major: 4,
  minor: 6,
  patch: 7
}, A = /* @__PURE__ */ f("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = zc;
  const r = e._zod.def.checks, o = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
  for (const s of o)
    for (const i of s._zod.onattach)
      i(e);
  if (o.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (a, c, u) => {
      if (a.memo)
        return a;
      let l = oe(a), h;
      for (const m of c) {
        if (m._zod.def.when) {
          if (pa(a) || !m._zod.def.when(a))
            continue;
        } else if (l)
          continue;
        const p = a.issues.length, _ = m._zod.check(a);
        if (_ instanceof Promise && u?.async === !1)
          throw new ye();
        if (h || _ instanceof Promise)
          h = (h ?? Promise.resolve()).then(async () => {
            await _, a.issues.length !== p && (Kt(a.issues, p, e), l || (l = oe(a, p)));
          });
        else {
          if (a.issues.length === p)
            continue;
          Kt(a.issues, p, e), l || (l = oe(a, p));
        }
      }
      return h ? h.then(() => a) : a;
    }, i = (a, c, u) => {
      if (oe(a))
        return a.aborted = !0, a;
      const l = s(c, o, u);
      if (l instanceof Promise) {
        if (u.async === !1)
          throw new ye();
        return l.then((h) => e._zod.parse(h, u));
      }
      return e._zod.parse(l, u);
    };
    e._zod.run = (a, c) => {
      if (c.skipChecks)
        return e._zod.parse(a, c);
      if (c.direction === "backward") {
        const l = e._zod.parse({ value: a.value, issues: [] }, { ...c, skipChecks: !0 });
        return l instanceof Promise ? l.then((h) => i(h, a, c)) : i(l, a, c);
      }
      const u = e._zod.parse(a, c);
      if (u instanceof Promise) {
        if (c.async === !1)
          throw new ye();
        return u.then((l) => s(l, o, c));
      }
      return s(u, o, c);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return wo(this, "~standard", ko(this));
  },
  set "~standard"(e) {
    me(this, "~standard", e);
  }
}), To = (e, t) => e.issues.length ? { issues: e.issues.map((n) => Ze(n, t, be())) } : { value: e.value };
async function Mc(e, t) {
  const n = { async: !0 };
  return To(await e._zod.run({ value: t, issues: [] }, n), n);
}
function ko(e) {
  return {
    validate: (t) => {
      const n = { async: !1 };
      try {
        const r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
          return To(r, n);
      } catch {
      }
      return Mc(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
const In = /* @__PURE__ */ f("$ZodString", (e, t) => {
  A.init(e, t), e._zod.pattern = t.pattern ?? _c, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: e
    }), n;
  };
}), P = /* @__PURE__ */ f("$ZodStringFormat", (e, t) => {
  Tt.init(e, t), In.init(e, t);
}), Dc = /* @__PURE__ */ f("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = ec), P.init(e, t);
}), Zc = /* @__PURE__ */ f("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = Vn(r));
  } else
    t.pattern ?? (t.pattern = Vn());
  P.init(e, t);
}), Lc = /* @__PURE__ */ f("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = tc), P.init(e, t);
}), Ro = 1, _t = 2;
function Po(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Fc(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Po(e) || _t : jc(e, t);
}
function jc(e, t) {
  if (!t.normalize && t.protocol?.source === lc.source && !/^https?:\/\//i.test(e))
    return Ro;
  try {
    if (typeof URL < "u") {
      const n = URL;
      if (typeof n.parse == "function")
        return n.parse(e) ?? _t;
    }
    return new URL(e);
  } catch {
    return _t;
  }
}
const Uc = /[\t\n\r]/g;
function Yn(e) {
  return e.replace(Uc, "");
}
function Wc(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function xc(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
const Hc = /* @__PURE__ */ f("$ZodURL", (e, t) => {
  P.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim(), o = Fc(r, t);
      if (o === Ro) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === _t) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === !0) {
        n.value = Yn(r);
        return;
      }
      t.hostname && !Wc(o, t.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !xc(o, t.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), n.value = t.normalize ? o.href : Yn(r);
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Kc = /* @__PURE__ */ f("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = rc()), P.init(e, t);
}), Bc = /* @__PURE__ */ f("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? Xa : qa(t.length)), P.init(e, t);
}), Vc = /* @__PURE__ */ f("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Ba), P.init(e, t);
}), Yc = /* @__PURE__ */ f("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Va), P.init(e, t);
}), Jc = /* @__PURE__ */ f("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ya), P.init(e, t);
}), Gc = /* @__PURE__ */ f("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = Ja), P.init(e, t);
}), Xc = /* @__PURE__ */ f("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Ga), P.init(e, t);
}), qc = /* @__PURE__ */ f("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = mc(t)), P.init(e, t);
}), Qc = /* @__PURE__ */ f("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = hc), P.init(e, t);
}), eu = /* @__PURE__ */ f("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = pc(t)), P.init(e, t);
}), tu = /* @__PURE__ */ f("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Qa), P.init(e, t);
}), nu = /* @__PURE__ */ f("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = oc), P.init(e, t);
}), ru = /^[0-9a-fA-F:.]+$/;
function No(e) {
  return ru.test(e) ? Po(`http://[${e}]`) : !1;
}
const ou = /* @__PURE__ */ f("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = sc), P.init(e, t), e._zod.check = (n) => {
    No(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), su = /* @__PURE__ */ f("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = ic), P.init(e, t);
});
function iu(e) {
  const t = e.split("/");
  if (t.length !== 2)
    return !1;
  const [n, r] = t;
  if (!r)
    return !1;
  const o = Number(r);
  return `${o}` !== r || o < 0 || o > 128 ? !1 : No(n);
}
const au = /* @__PURE__ */ f("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = ac), P.init(e, t), e._zod.check = (n) => {
    iu(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Co(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Ao = /^[0-9a-zA-Z+/]*={0,2}$/, cu = /* @__PURE__ */ f("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Ao), P.init(e, t), e._zod.check = (n) => {
    Co(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Tn = /^[A-Za-z0-9_-]*$/;
function uu(e) {
  if (!Tn.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Co(n);
}
const lu = /* @__PURE__ */ f("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Tn), P.init(e, t), e._zod.check = (n) => {
    uu(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), du = /* @__PURE__ */ f("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = dc), P.init(e, t);
});
function fu(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const o = JSON.parse(atob(r));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
const hu = /* @__PURE__ */ f("$ZodJWT", (e, t) => {
  P.init(e, t), e._zod.check = (n) => {
    fu(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), $o = /* @__PURE__ */ f("$ZodNumber", (e, t) => {
  A.init(e, t), e._zod.pattern = gc, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    const s = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : String(o) : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...s ? { received: s } : {}
    }), n;
  };
}), pu = /* @__PURE__ */ f("$ZodNumberFormat", (e, t) => {
  Ec.init(e, t), $o.init(e, t);
}), mu = /* @__PURE__ */ f("$ZodBoolean", (e, t) => {
  A.init(e, t), e._zod.pattern = vc, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const o = n.value;
    return typeof o == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
}), _u = /* @__PURE__ */ f("$ZodUnknown", (e, t) => {
  A.init(e, t), e._zod.parse = (n) => n;
}), gu = /* @__PURE__ */ f("$ZodNever", (e, t) => {
  A.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function vu(e, t) {
  const n = xn(e._zod.def.checks);
  if (!n.length)
    return;
  const r = Math.min(...n.map((s) => s[0])), o = e._zod.parse;
  e._zod.parse = (s, i) => {
    const a = t(s.value);
    if (a > r && !i?.skipChecks && i?.direction !== "backward") {
      for (const [c, u] of xn(e._zod.def.checks))
        if (a > c && u._zod.def.when(s)) {
          const l = s.issues.length;
          return u._zod.check(s), s.issues[l].continue = !1, Kt(s.issues, l, e), s;
        }
    }
    return o(s, i);
  };
}
const wu = (e) => Array.isArray(e) ? e.length : -1;
function Jn(e, t, n) {
  e.issues.length && t.issues.push(...vo(n, e.issues)), t.value[n] = e.value;
}
const bu = /* @__PURE__ */ f("$ZodArray", (e, t) => {
  A.init(e, t);
  const n = X.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    const s = r.value;
    if (!Array.isArray(s))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: e
      }), r;
    r.value = n ? n.alloc(e, r, Array(s.length), o) : Array(s.length);
    const i = [], a = o?.abortEarly;
    for (let c = 0; c < s.length; c++) {
      const u = s[c], l = t.element._zod.run({
        value: u,
        issues: []
      }, o);
      if (l instanceof Promise)
        i.push(l.then((h) => Jn(h, r, c)));
      else if (Jn(l, r, c), a && l.issues.length !== 0 && oe(l))
        break;
    }
    return i.length ? Promise.all(i).then(() => r) : r;
  }, vu(e, wu);
});
function gt(e, t, n, r, o, s) {
  const i = n in r, a = s === "optional";
  if (!(!i && a && o === "optional")) {
    if (e.issues.length) {
      if (o !== void 0 && a && !i)
        return;
      t.issues.push(...vo(n, e.issues));
    }
    if (!i && o === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n]
      });
      return;
    }
    e.value === void 0 ? (i || o === "defaulted" && !a) && (t.value[n] = void 0) : t.value[n] = e.value;
  }
}
const yu = [];
function zo(e) {
  const t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : yu, o = r.length ? [...t, ...r] : t;
  for (const i of o)
    if (!e.shape?.[i]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);
  const s = ia(e.shape);
  return {
    ...e,
    allKeys: o,
    symbolKeys: r,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(s)
  };
}
function Mo(e, t, n, r, o, s, i) {
  const a = [], c = o.keySet, u = o.catchall._zod, l = u.def.type, h = u.optin, m = u.optout;
  let p = 0;
  for (const _ in t) {
    if (i && n.issues.length !== p) {
      if (oe(n, p))
        break;
      p = n.issues.length;
    }
    if (c.has(_))
      continue;
    if (_ === "__proto__") {
      l === "never" && a.push(_);
      continue;
    }
    if (l === "never") {
      a.push(_);
      continue;
    }
    const w = u.run({ value: t[_], issues: [] }, r);
    w instanceof Promise ? e.push(w.then((y) => gt(y, n, _, t, h, m))) : gt(w, n, _, t, h, m);
  }
  return a.length && n.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: s,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const Eu = /* @__PURE__ */ f("$ZodObject", (e, t) => {
  A.init(e, t);
  const n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
  if (r) {
    const u = () => {
      const l = { ...r };
      return Object.defineProperty(t, "shape", { value: l }), u.raw = l, l;
    };
    u.raw = r, Object.defineProperty(t, "shape", { get: u });
  }
  const o = St(() => zo(t));
  O(e, "propValues", (u) => {
    const l = u.def.shape, h = {};
    for (const m in l) {
      const p = l[m]._zod;
      if (p.values) {
        Object.prototype.hasOwnProperty.call(h, m) || ve(h, m, /* @__PURE__ */ new Set());
        for (const _ of p.values)
          h[m].add(_);
        p.optin !== void 0 && h[m].add(void 0);
      }
    }
    return h;
  });
  const s = Ye, i = t.catchall;
  let a;
  const c = X.memoizer;
  c?.attach(e), e._zod.parse = (u, l) => {
    a ?? (a = o.value);
    const h = u.value;
    if (!s(h))
      return u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: h,
        inst: e
      }), u;
    u.value = c ? c.alloc(e, u, {}, l) : {};
    const m = [], p = a.shape, _ = l?.abortEarly;
    let w = u.issues.length;
    for (const y of a.allKeys) {
      if (_ && u.issues.length !== w) {
        if (oe(u, w))
          break;
        w = u.issues.length;
      }
      if (y === "__proto__")
        continue;
      const k = p[y], B = k._zod.optin, ee = k._zod.optout, te = k._zod.run({ value: h[y], issues: [] }, l);
      te instanceof Promise ? m.push(te.then((z) => gt(z, u, y, h, B, ee))) : gt(te, u, y, h, B, ee);
    }
    return i ? Mo(m, h, u, l, o.value, e, _ === !0) : m.length ? Promise.all(m).then(() => u) : u;
  };
}), Su = /* @__PURE__ */ f("$ZodObjectJIT", (e, t) => {
  Eu.init(e, t);
  const n = e._zod.parse, r = St(() => zo(t)), o = X.memoizer, s = (p) => {
    const _ = r.value, w = _.symbolKeys, y = new $c(["payload", "ctx"], { shape: p, inst: e, memo: o, syms: w }), k = (z) => `shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`, B = (z, I) => `
          let ${z}_ab = false;
          for (let i = 0; i < ${z}.issues.length; i++) {
            const iss = ${z}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${z}_ab = true;
          }
          if (${z}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    y.write("const input = payload.value;");
    const ee = /* @__PURE__ */ Object.create(null);
    let te = 0;
    for (const z of _.allKeys)
      ee[z] = `key_${te++}`;
    y.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const z of _.allKeys) {
      if (z === "__proto__")
        continue;
      const I = ee[z], x = typeof z == "symbol" ? `syms[${w.indexOf(z)}]` : na(z), ne = `${x} in input`, nt = p[z], Fe = nt?._zod?.optin, Zn = Fe !== void 0, Js = nt?._zod?.optout === "optional";
      if (y.write(`const ${I} = ${k(x)};`), Zn && Js) {
        const Gs = Fe === "optional" ? `${I}_present` : `${I}.value !== undefined || ${I}_present`;
        y.write(`
        const ${I}_present = ${ne};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${B(I, x)}
          }

          if (${Gs}) {
            newResult[${x}] = ${I}.value;
          }
        }

      `);
      } else Zn ? (y.write(`
        if (${I}.issues.length) {${B(I, x)}
        }
      `), Fe === "defaulted" ? y.write(`newResult[${x}] = ${I}.value;`) : y.write(`
        if (${I}.value !== undefined || ${ne}) {
          newResult[${x}] = ${I}.value;
        }
      `)) : y.write(`
        const ${I}_present = ${ne};
        if (${I}.issues.length) {${B(I, x)}
        }
        if (!${I}_present && !${I}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${x}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${I}_present) {
          newResult[${x}] = ${I}.value;
        }

      `);
    }
    return y.write("payload.value = newResult;"), y.write("return payload;"), y.compile();
  };
  let i;
  const a = Ye, c = !X.jitless, l = c && oa.value, h = t.catchall;
  let m;
  e._zod.parse = (p, _) => {
    m ?? (m = r.value);
    const w = p.value;
    return a(w) ? c && l && _?.async === !1 && _.jitless !== !0 ? (i || (i = s(t.shape)), p = i(p, _), h ? Mo([], w, p, _, m, e, _?.abortEarly === !0) : p) : n(p, _) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: w,
      inst: e
    }), p);
  };
});
function Gn(e, t, n, r) {
  for (const s of e)
    if (s.issues.length === 0)
      return t.value = s.value, t;
  const o = e.filter((s) => !oe(s));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((s) => s.issues.map((i) => Ze(i, r, be())))
  }), t);
}
const Do = /* @__PURE__ */ f("$ZodUnion", (e, t) => {
  A.init(e, t), O(e, "optin", (r) => r.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), O(e, "optout", (r) => r.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), O(e, "values", (r) => {
    if (r.def.options.every((o) => o._zod.values))
      return new Set(r.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), O(e, "pattern", (r) => {
    if (r.def.options.every((o) => o._zod.pattern)) {
      const o = r.def.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${o.map((s) => _n(s.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let s = !1;
    const i = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (c instanceof Promise)
        i.push(c), s = !0;
      else {
        if (c.issues.length === 0)
          return c;
        i.push(c);
      }
    }
    return s ? Promise.all(i).then((a) => Gn(a, r, e, o)) : Gn(i, r, e, o);
  };
});
function Ou(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.options) {
    const r = n._zod.propValues?.[e.discriminator];
    if (!r || r.size === 0)
      throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
    for (const o of r)
      if (t.has(o)) {
        if (o !== void 0)
          throw new Error(`Duplicate discriminator value "${String(o)}"`);
        t.set(o, null);
      } else
        t.set(o, n);
  }
  return t;
}
const Iu = /* @__PURE__ */ f("$ZodDiscriminatedUnion", (e, t) => {
  t.inclusive = !1, Do.init(e, t);
  const n = e._zod.parse;
  O(e, "propValues", (o) => {
    const s = {};
    let i = 0;
    for (const a of o.def.options) {
      const c = a._zod.propValues;
      if (!c || Object.keys(c).length === 0)
        throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);
      c[o.def.discriminator]?.has(void 0) && i++;
      for (const [u, l] of Object.entries(c)) {
        Object.prototype.hasOwnProperty.call(s, u) || ve(s, u, /* @__PURE__ */ new Set());
        for (const h of l)
          s[u].add(h);
      }
    }
    return !o.def.unionFallback && i > 1 && s[o.def.discriminator]?.delete(void 0), s;
  }), t.options.forEach((o, s) => {
    const i = gn(o._zod.def);
    if (i && !Object.prototype.hasOwnProperty.call(i, t.discriminator))
      throw new Error(`Invalid discriminated union option at index "${s}"`);
  });
  const r = St(() => Ou(t));
  e._zod.parse = (o, s) => {
    const i = o.value;
    if (!Ye(i))
      return o.issues.push({
        code: "invalid_type",
        expected: "object",
        input: i,
        inst: e
      }), o;
    const a = i?.[t.discriminator], c = r.value.get(a);
    return c && (a !== void 0 || s.direction !== "backward") ? c._zod.run(o, s) : t.unionFallback || s.direction === "backward" ? n(o, s) : (o.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: t.discriminator,
      options: Array.from(r.value.keys()).filter((u) => r.value.get(u) !== null),
      input: i,
      path: [t.discriminator],
      inst: e
    }), o);
  };
}), Tu = /* @__PURE__ */ f("$ZodIntersection", (e, t) => {
  A.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, s = t.left._zod.run({ value: o, issues: [] }, r), i = t.right._zod.run({ value: o, issues: [] }, r);
    return s instanceof Promise || i instanceof Promise ? Promise.all([s, i]).then(([c, u]) => Xn(n, c, u)) : Xn(n, s, i);
  };
});
function Vt(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Je(e) && Je(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((s) => n.indexOf(s) !== -1), o = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (const s of r) {
      if (s === "__proto__")
        continue;
      const i = Vt(e[s], t[s]);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [s, ...i.mergeErrorPath]
        };
      o[s] = i.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r], s = t[r], i = Vt(o, s);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...i.mergeErrorPath]
        };
      n.push(i.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Xn(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o;
  const s = /* @__PURE__ */ new Map(), i = (u, l) => {
    let h;
    if (u.code === "unrecognized_keys" && !u.path?.length)
      o ?? (o = u), h = u.keys;
    else if (u.code === "invalid_key" && u.origin === "record" && u.path?.length === 1) {
      const m = String(u.path[0]);
      s.has(m) || s.set(m, u), h = [m];
    } else
      return !1;
    for (const m of h)
      r.has(m) || r.set(m, {}), r.get(m)[l] = !0;
    return !0;
  };
  for (const u of t.issues)
    i(u, "l") || e.issues.push(u);
  for (const u of n.issues)
    i(u, "r") || e.issues.push(u);
  const a = [...r].filter(([, u]) => u.l && u.r).map(([u]) => u);
  if (a.length) {
    const u = o ? a.filter((l) => o.keys.includes(l)) : [];
    u.length && e.issues.push({ ...o, keys: u });
    for (const l of a)
      !u.includes(l) && s.has(l) && e.issues.push(s.get(l));
  }
  const c = Vt(t.value, n.value);
  if (!c.valid) {
    if (oe(e))
      return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
const ku = /* @__PURE__ */ f("$ZodEnum", (e, t) => {
  A.init(e, t);
  const n = xt(t.entries), r = new Set(n);
  e._zod.values = r, O(e, "pattern", (o) => {
    const s = xt(o.def.entries).filter((i) => sa.has(typeof i));
    return new RegExp(s.length ? `^(${s.map((i) => Ae(i.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, s) => {
    const i = o.value;
    return r.has(i) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: i,
      inst: e
    }), o;
  };
}), Ru = /* @__PURE__ */ f("$ZodLiteral", (e, t) => {
  A.init(e, t);
  const n = new Set(t.values);
  e._zod.values = n, O(e, "pattern", (r) => {
    const o = r.def.values;
    return new RegExp(o.length ? `^(${o.map((s) => typeof s == "string" ? Ae(s) : s ? Ae(s.toString()) : String(s)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (r, o) => {
    const s = r.value;
    return n.has(s) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), r;
  };
}), Pu = /* @__PURE__ */ f("$ZodTransform", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", X.memoizer?.guard(e), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new yo(e.constructor.name);
    const o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((i) => (n.value = i, n));
    if (o instanceof Promise)
      throw new ye();
    return n.value = o, n;
  };
});
function qn(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
const Zo = /* @__PURE__ */ f("$ZodOptional", (e, t) => {
  A.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", O(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), O(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${_n(r.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted")
        return n;
      const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
      return o instanceof Promise ? o.then((s) => qn(n, s)) : qn(n, o);
    }
    return t.innerType._zod.run(n, r);
  };
}), Nu = /* @__PURE__ */ f("$ZodExactOptional", (e, t) => {
  Zo.init(e, t), O(e, "values", (n) => n.def.innerType._zod.values), O(e, "pattern", (n) => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), Cu = /* @__PURE__ */ f("$ZodNullable", (e, t) => {
  A.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin), O(e, "optout", (n) => n.def.innerType._zod.optout), O(e, "pattern", (n) => {
    const r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${_n(r.source)}|null)$`) : void 0;
  }), O(e, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), Au = /* @__PURE__ */ f("$ZodDefault", (e, t) => {
  A.init(e, t), e._zod.optin = "defaulted", O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => Qn(s, t)) : Qn(o, t);
  };
});
function Qn(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const $u = /* @__PURE__ */ f("$ZodPrefault", (e, t) => {
  A.init(e, t), e._zod.optin = "defaulted", O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), zu = /* @__PURE__ */ f("$ZodNonOptional", (e, t) => {
  A.init(e, t), O(e, "values", (n) => {
    const r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => er(s, e)) : er(o, e);
  };
});
function er(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function tr(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map((o) => Ze(o, r, be()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
const Mu = /* @__PURE__ */ f("$ZodCatch", (e, t) => {
  A.init(e, t), O(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), O(e, "optout", (n) => n.def.innerType._zod.optout), O(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return o instanceof Promise ? o.then((s) => tr(n, s, t, r)) : tr(n, o, t, r);
  };
}), Du = /* @__PURE__ */ f("$ZodPipe", (e, t) => {
  A.init(e, t), O(e, "values", (n) => n.def.in._zod.values), O(e, "optin", (n) => n.def.in._zod.optin), O(e, "optout", (n) => n.def.out._zod.optout), O(e, "propValues", (n) => n.def.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const s = t.out._zod.run(n, r);
      return s instanceof Promise ? s.then((i) => st(i, t.in, r)) : st(s, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => st(s, t.out, r)) : st(o, t.out, r);
  };
});
function st(e, t, n) {
  return e.issues.some((r) => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n);
}
const Zu = /* @__PURE__ */ f("$ZodReadonly", (e, t) => {
  A.init(e, t), O(e, "propValues", (n) => n.def.innerType._zod.propValues), O(e, "values", (n) => n.def.innerType._zod.values), O(e, "optin", (n) => n.def.innerType?._zod?.optin), O(e, "optout", (n) => n.def.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(nr) : nr(o);
  };
});
function nr(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
const Lu = /* @__PURE__ */ f("$ZodCustom", (e, t) => {
  W.init(e, t), A.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((s) => rr(s, n, r, e));
    rr(o, n, r, e);
  };
});
function rr(e, t, n, r) {
  if (!e) {
    const o = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(Ge(o));
  }
}
class Fu extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const Yt = "~memo", or = [];
function Lo(e) {
  return e !== null && typeof e == "object";
}
function Ct(e) {
  return e.map((t) => t.path ? { ...t, path: t.path.slice() } : { ...t });
}
const Fo = /* @__PURE__ */ new WeakMap(), xe = 0, ft = 1, Ke = 2;
function ht(e, t, n) {
  const r = Fo.get(e);
  if (r !== void 0)
    return r ? Ke : xe;
  if (t.has(e))
    return Ke;
  t.add(e);
  let o = xe;
  const s = (l) => {
    if (o !== Ke && l?._zod) {
      const h = ht(l, t);
      h > o && (o = h);
    }
  }, i = (l, h) => {
    let m = xe;
    for (const p of Reflect.ownKeys(l)) {
      const _ = Object.getOwnPropertyDescriptor(l, p);
      if (!_.enumerable)
        continue;
      const w = _.get ? ft : _.value?._zod ? ht(_.value, t) : xe;
      w > m && (m = w);
    }
    return m;
  }, a = (l) => {
    l > o && (o = l);
  }, c = e._zod.def;
  switch (c.type) {
    case "object": {
      const l = gn(c);
      a(l ? i(l) : ft), s(c.catchall);
      break;
    }
    case "array":
      s(c.element);
      break;
    case "tuple":
      for (const l of c.items)
        s(l);
      s(c.rest);
      break;
    case "record":
    case "map":
      s(c.keyType), s(c.valueType);
      break;
    case "set":
      s(c.valueType);
      break;
    case "union":
      for (const l of c.options)
        s(l);
      break;
    case "intersection":
      s(c.left), s(c.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      s(c.innerType);
      break;
    case "pipe":
      s(c.in), s(c.out);
      break;
    case "function":
      s(c.input), s(c.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const l = c._cachedInner ?? void 0;
      a(l ? ht(l, t) : ft);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const l in c) {
        const h = Object.getOwnPropertyDescriptor(c, l);
        if (!h || h.get)
          continue;
        const m = h.value;
        if (!(!m || typeof m != "object")) {
          if (m._zod)
            s(m);
          else if (Array.isArray(m))
            for (const p of m)
              s(p);
        }
      }
  }
  return t.delete(e), ju(e, o);
}
function ju(e, t) {
  return t !== ft && Fo.set(e, t === Ke), t;
}
function Uu(e, t) {
  let n = e.buckets.get(t);
  return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
let it;
const at = [], Wu = {
  alloc(e, t, n) {
    const r = it;
    if (!r)
      return n;
    it = void 0;
    const o = { value: n, issues: null };
    return r.set(t.value, o), at.push(o), n;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const n = e._zod.parse, r = (o, s) => {
        if (s.direction !== "backward" && Hu(s, o.value))
          throw new Fu();
        return n(o, s);
      };
      e._zod.parse = r, e._zod.run === n && (e._zod.run = r);
    });
  },
  attach(e) {
    var t;
    let n, r = !1, o, s;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      const i = e._zod.parse, a = (c, u) => {
        if (n === void 0) {
          const k = ht(e, /* @__PURE__ */ new Set());
          if (k === xe)
            return e._zod.parse = i, e._zod.run === a && (e._zod.run = i), i(c, u);
          k === Ke || r ? n = !0 : r = !0;
        }
        const l = c.value;
        if (!Lo(l))
          return i(c, u);
        let h = u[Yt];
        h || (h = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, u[Yt] = h);
        let m;
        o === u ? m = s : (m = Uu(h, e), o = u, s = m);
        const p = m.get(l);
        if (p)
          return c.value = p.value, p.issues ? p.issues.length && c.issues.push(...Ct(p.issues)) : (c.memo = !0, h.backEdges ?? (h.backEdges = /* @__PURE__ */ new WeakSet()), h.backEdges.add(p.value)), c;
        it = m;
        const _ = at.length, w = i(c, u);
        it = void 0;
        const y = at.length > _ ? at.pop() : void 0;
        return w instanceof Promise ? w.then((k) => (y && (y.issues = k.issues.length ? Ct(k.issues) : or), k)) : (y && (y.issues = w.issues.length ? Ct(w.issues) : or), w);
      };
      e._zod.parse = a, e._zod.run === i && (e._zod.run = a);
    });
  }
};
function xu() {
  return Wu;
}
function Hu(e, t) {
  const n = e[Yt]?.backEdges;
  return n !== void 0 && Lo(t) && n.has(t);
}
const Ku = () => {
  const e = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function t(s) {
    return e[s] ?? null;
  }
  const n = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, r = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function o(s, i) {
    return s === "number" && typeof i == "number" && !Number.isFinite(i) ? String(i) : r[s] ?? s;
  }
  return (s) => {
    switch (s.code) {
      case "invalid_type": {
        const i = o(s.expected), a = _a(s.input), c = o(a, s.input);
        return `Invalid input: expected ${i}, received ${c}`;
      }
      case "invalid_value":
        return s.values.length === 1 ? `Invalid input: expected ${mo(s.values[0])}` : `Invalid option: expected one of ${Un(s.values, "|")}`;
      case "too_big": {
        const i = s.exact ? "exactly " : s.inclusive ? "<=" : "<", a = t(s.origin);
        return a ? `Too big: expected ${s.origin ?? "value"} to have ${i}${s.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${s.origin ?? "value"} to be ${i}${s.maximum.toString()}`;
      }
      case "too_small": {
        const i = s.exact ? "exactly " : s.inclusive ? ">=" : ">", a = t(s.origin);
        return a ? `Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}` : `Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`;
      }
      case "invalid_format": {
        const i = s;
        return i.format === "starts_with" ? `Invalid string: must start with "${i.prefix}"` : i.format === "ends_with" ? `Invalid string: must end with "${i.suffix}"` : i.format === "includes" ? `Invalid string: must include "${i.includes}"` : i.format === "regex" ? `Invalid string: must match pattern ${i.pattern}` : `Invalid ${n[i.format] ?? s.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${s.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${s.keys.length > 1 ? "s" : ""}: ${Un(s.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${s.origin}`;
      case "invalid_union":
        return s.options && Array.isArray(s.options) && s.options.length > 0 ? `Invalid discriminator value. Expected ${s.options.map((a) => `'${a}'`).join(" | ")}` : s.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${s.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function Bu() {
  return {
    localeError: Ku()
  };
}
var sr;
class Vu {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const r = n[0];
    return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      delete r.id;
      const o = { ...r, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function Yu() {
  return new Vu();
}
(sr = globalThis).__zod_globalRegistry ?? (sr.__zod_globalRegistry = Yu());
const He = globalThis.__zod_globalRegistry;
function jo(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function Ju(e, t) {
  return new e(jo({ type: "string", ...g(t) }));
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xu(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function el(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tl(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Uo(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nl(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rl(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ol(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sl(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function il(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function al(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cl(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ul(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ll(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function dl(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fl(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hl(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pl(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ml(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _l(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function gl(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vl(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wl(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function bl(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yl(e, t) {
  return new e(jo({ type: "number", checks: [], ...g(t) }));
}
// @__NO_SIDE_EFFECTS__
function El(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Sl(e, t) {
  return new e({
    type: "boolean",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ol(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function Il(e, t) {
  return new e({
    type: "never",
    ...g(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ir(e, t) {
  return new Oo({
    check: "less_than",
    ...g(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function At(e, t) {
  return new Oo({
    check: "less_than",
    ...g(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function ar(e, t) {
  return new Io({
    check: "greater_than",
    ...g(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function $t(e, t) {
  return new Io({
    check: "greater_than",
    ...g(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function cr(e, t) {
  return new yc({
    check: "multiple_of",
    ...g(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Wo(e, t) {
  return new Sc({
    check: "max_length",
    ...g(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function vt(e, t) {
  return new Oc({
    check: "min_length",
    ...g(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function xo(e, t) {
  return new Ic({
    check: "length_equals",
    ...g(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Tl(e, t) {
  return new Tc({
    check: "string_format",
    format: "regex",
    ...g(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function kl(e) {
  return new kc({
    check: "string_format",
    format: "lowercase",
    ...g(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Rl(e) {
  return new Rc({
    check: "string_format",
    format: "uppercase",
    ...g(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Pl(e, t) {
  return new Pc({
    check: "string_format",
    format: "includes",
    ...g(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Nl(e, t) {
  return new Nc({
    check: "string_format",
    format: "starts_with",
    ...g(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Cl(e, t) {
  return new Cc({
    check: "string_format",
    format: "ends_with",
    ...g(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Le(e) {
  return new Ac({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function Al(e) {
  return /* @__PURE__ */ Le((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function $l() {
  return /* @__PURE__ */ Le((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function zl() {
  return /* @__PURE__ */ Le((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ml() {
  return /* @__PURE__ */ Le((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Dl() {
  return /* @__PURE__ */ Le((e) => ra(e));
}
// @__NO_SIDE_EFFECTS__
function Zl(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...g(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Ll(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...g(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Fl(e, t) {
  const n = /* @__PURE__ */ jl((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(Ge(o, r.value, n._zod.def));
    else {
      const s = o;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = r.value), s.inst ?? (s.inst = n), s.continue ?? (s.continue = !n._zod.def.abort), r.issues.push(Ge(s));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function jl(e, t) {
  const n = new W({
    check: "custom",
    ...g(t)
  });
  return n._zod.check = e, n;
}
function Be(e, ...t) {
  for (const n of t)
    for (const r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && ve(e, r, n[r]);
  return e;
}
function Ho(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? He,
    target: t,
    unrepresentable: e?.unrepresentable ?? "throw",
    override: e?.override ?? (() => {
    }),
    io: e?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: e?.cycles ?? "ref",
    reused: e?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: e?.external ?? void 0
  };
}
function _e(e, t, n, r, o) {
  const s = typeof t.unrepresentable == "function" ? t.unrepresentable({ zodSchema: e, path: r.path, message: o }) : t.unrepresentable;
  if (s === "any")
    return !1;
  if (s === void 0 || s === "throw")
    throw new Error(o);
  return Object.assign(n, s), !0;
}
function L(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  const o = e._zod.def, s = t.seen.get(e);
  if (s)
    return s.count++, n.schemaPath.includes(e) && (s.cycle = n.path), s.schema;
  const i = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, i), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  const a = e._zod.toJSONSchema?.();
  if (a)
    i.schema = a;
  else {
    const l = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, i.schema, l);
    else {
      const m = i.schema, p = t.processors[o.type];
      if (!p)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      p(e, t, m, l);
    }
    const h = e._zod.parent;
    h && (i.ref || (i.ref = h), L(h, t, l), t.seen.get(h).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Be(i.schema, c), t.io === "input" && F(e) && (delete i.schema.examples, delete i.schema.default), t.io === "input" && "_prefault" in i.schema && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, t.seen.get(e).schema;
}
function ur(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Ko(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external)
    return;
  const r = /* @__PURE__ */ new Map();
  for (const i of e.seen.entries()) {
    const a = e.metadataRegistry.get(i[0])?.id;
    if (a) {
      const c = r.get(a);
      if (c && c !== i[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, i[0]);
    }
  }
  const o = (i) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const h = e.external.registry.get(i[0])?.id, m = e.external.uri ?? ((_) => _);
      if (h)
        return { ref: m(h) };
      const p = i[1].defId ?? i[1].schema.id ?? `schema${e.counter++}`;
      return i[1].defId = p, { defId: p, ref: `${m("__shared")}#/${a}/${ur(p)}` };
    }
    const c = "#", u = `${c}/${a}/`;
    if (i[1] === n && !i[1].schema.id)
      return { ref: c };
    const l = i[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: l, ref: u + ur(l) };
  }, s = (i) => {
    if (i[1].schema.$ref)
      return;
    const a = i[1], { ref: c, defId: u } = o(i);
    a.def = { ...a.schema }, u && (a.defId = u);
    const l = a.schema;
    for (const h in l)
      delete l[h];
    l.$ref = c;
  };
  if (e.cycles === "throw")
    for (const i of e.seen.entries()) {
      const a = i[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const i of e.seen.entries()) {
    const a = i[1];
    if (t === i[0]) {
      s(i);
      continue;
    }
    if (e.external) {
      const u = e.external.registry.get(i[0])?.id;
      if (t !== i[0] && u) {
        s(i);
        continue;
      }
    }
    if (e.metadataRegistry.get(i[0])?.id) {
      s(i);
      continue;
    }
    if (a.cycle) {
      s(i);
      continue;
    }
    a.count > 1 && e.reused === "ref" && s(i);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Bo(e) {
  const t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return;
  const n = [];
  for (const r of t) {
    if (!r || typeof r != "object")
      return;
    Bo(r);
    const o = Object.keys(r);
    if (o.length !== 1 || o[0] !== "type")
      return;
    const s = r.type;
    for (const i of Array.isArray(s) ? s : [s]) {
      if (typeof i != "string")
        return;
      n.includes(i) || n.push(i);
    }
  }
  delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
const Vo = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), lr = ["oneOf", "anyOf"];
function dr(e) {
  const t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function Jt(e) {
  const t = [];
  for (const s of e) {
    if (typeof s != "object" || s.type !== "object")
      return null;
    for (const i in s)
      if (!Vo.has(i))
        return null;
    t.push(s);
  }
  const n = {}, r = /* @__PURE__ */ new Set();
  for (const s of t) {
    for (const i in s.properties) {
      if (Object.prototype.hasOwnProperty.call(n, i))
        continue;
      const a = [];
      for (const u of t) {
        const l = u.properties?.[i] ?? dr(u);
        l != null && (a.some((h) => JSON.stringify(h) === JSON.stringify(l)) || a.push(l));
      }
      const c = a.length === 1 ? a[0] : Jt(a) ?? { allOf: a };
      ve(n, i, c);
    }
    for (const i of s.required ?? [])
      r.add(i);
  }
  const o = { type: "object", properties: n };
  if (r.size && (o.required = [...r]), t.every((s) => s.additionalProperties === !1))
    o.additionalProperties = !1;
  else {
    const s = [];
    for (const i of t) {
      const a = dr(i);
      a && !s.some((c) => JSON.stringify(c) === JSON.stringify(a)) && s.push(a);
    }
    s.length === 1 ? o.additionalProperties = s[0] : s.length > 1 && (o.additionalProperties = { allOf: s });
  }
  return o;
}
function Ul(e) {
  const t = e.allOf;
  if (!Array.isArray(t) || t.length < 2)
    return;
  for (const o of Vo)
    if (o in e)
      return;
  const n = t.filter((o) => lr.some((s) => Array.isArray(o[s])));
  let r = null;
  if (!n.length)
    r = Jt(t);
  else {
    const o = n[0], s = lr.find((c) => Array.isArray(o[c]));
    if (Object.keys(o).length !== 1)
      return;
    const i = t.filter((c) => c !== o), a = o[s].map((c) => Jt([...i, c]));
    if (a.some((c) => !c))
      return;
    r = { [s]: a };
  }
  r && (delete e.allOf, Be(e, r));
}
function Yo(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (a) => {
    const c = e.seen.get(a);
    if (c.ref === null)
      return;
    const u = c.def ?? c.schema, l = { ...u }, h = c.ref;
    if (c.ref = null, h) {
      r(h);
      const p = e.seen.get(h), _ = p.schema;
      if (_.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(_)) : Be(u, _), Be(u, l), a._zod.parent === h)
        for (const y in u)
          y === "$ref" || y === "allOf" || y in l || delete u[y];
      if (_.$ref && p.def)
        for (const y in u)
          y === "$ref" || y === "allOf" || y in p.def && JSON.stringify(u[y]) === JSON.stringify(p.def[y]) && delete u[y];
    }
    const m = a._zod.parent;
    if (m && m !== h) {
      r(m);
      const p = e.seen.get(m);
      if (p?.schema.$ref && (u.$ref = p.schema.$ref, p.def))
        for (const _ in u)
          _ === "$ref" || _ === "allOf" || _ in p.def && JSON.stringify(u[_]) === JSON.stringify(p.def[_]) && delete u[_];
    }
    e.override({
      zodSchema: a,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (const a of [...e.seen.entries()].reverse())
      r(a[0]);
    if (e.target !== "openapi-3.0")
      for (const a of e.seen.entries())
        Bo(a[1].def ?? a[1].schema);
    for (const a of e.deferred)
      a();
    if (e.intersections.length) {
      const a = /* @__PURE__ */ new Map();
      for (const c of e.seen.values())
        for (const u of [c.schema, c.def]) {
          const l = u?.allOf;
          if (!Array.isArray(l))
            continue;
          const h = a.get(l);
          h ? h.push(u) : a.set(l, [u]);
        }
      for (const c of e.intersections)
        for (const u of a.get(c) ?? [])
          Ul(u);
    }
  }
  const o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(a);
  }
  Be(o, n.defId ? n.schema : n.def ?? n.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && o.id === s && delete o.id;
  const i = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (const a of e.seen.entries()) {
      const c = a[1];
      c.def && c.defId && (c.def.id === c.defId && delete c.def.id, ve(i, c.defId, c.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(i).length > 0 && (e.target === "draft-2020-12" ? o.$defs = i : o.definitions = i);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: wt(t, "input", e.processors),
          output: wt(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function F(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return F(r.element, n);
  if (r.type === "set")
    return F(r.valueType, n);
  if (r.type === "lazy")
    return F(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return F(r.innerType, n);
  if (r.type === "intersection")
    return F(r.left, n) || F(r.right, n);
  if (r.type === "record" || r.type === "map")
    return F(r.keyType, n) || F(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : F(r.in, n) || F(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (F(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (F(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (F(o, n))
        return !0;
    return !!(r.rest && F(r.rest, n));
  }
  return !1;
}
const Wl = (e, t = {}) => (n) => {
  const r = Ho({ ...n, processors: t });
  return L(e, r), Ko(r, e), Yo(r, e);
}, wt = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: s } = r ?? {}, i = Ho({ ...o ?? {}, target: s, io: t, processors: n });
  return L(e, i), Ko(i, e), Yo(i, e);
}, $e = (e, t, n) => {
  (e[t] === void 0 || n > e[t]) && (e[t] = n);
}, ze = (e, t, n) => {
  (e[t] === void 0 || n < e[t]) && (e[t] = n);
}, fr = (e, t) => {
  $e(e, "minimum", t), ze(e, "maximum", t);
}, Jo = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Go = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Xo = (e, t) => {
  e.mime = e.mime ? e.mime.filter((n) => t.includes(n)) : [...t];
}, qo = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, hr = (e, t) => $e(e, "minimum", t.minimum), pr = (e, t) => ze(e, "maximum", t.maximum), mr = (e) => (t, n) => {
  qo(t, n.format);
  const [r, o] = e[n.format];
  $e(t, "minimum", r), ze(t, "maximum", o);
}, xl = {
  greater_than: (e, t) => $e(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => ze(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Jo(e, t.value),
  number_format: mr(_o),
  bigint_format: mr(aa),
  min_length: hr,
  max_length: pr,
  length_equals: (e, t) => fr(e, t.length),
  min_size: hr,
  max_size: pr,
  size_equals: (e, t) => fr(e, t.size),
  string_format: (e, t) => {
    qo(e, t.format), t.pattern && Go(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Xo(e, t.mime)
};
function J(e) {
  const t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (const s of r)
    xl[s._zod.def.check]?.(t, s._zod.def);
  const o = e._zod.bag;
  o.minimum !== void 0 && $e(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && $e(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && ze(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && ze(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && Jo(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && Xo(t, o.mime);
  for (const s of o.patterns ?? [])
    Go(t, s);
  return t;
}
const Hl = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, Kl = /* @__PURE__ */ new Map([
  [Ao, cc],
  [Tn, uc]
]), Bl = (e) => Kl.get(e) ?? e, Vl = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: s, maximum: i, format: a, patterns: c, contentEncoding: u, laxFormat: l } = J(e);
  if (typeof s == "number" && (o.minLength = s), typeof i == "number" && (o.maxLength = i), a && (o.format = Hl[a] ?? a, o.format === "" && delete o.format, (a === "time" || l) && delete o.format), u && (o.contentEncoding = u), c && c.size > 0) {
    const h = [...c].map(Bl);
    h.length === 1 ? o.pattern = h[0].source : h.length > 1 && (o.allOf = [
      ...h.map((m) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: m.source
      }))
    ]);
  }
}, Yl = (e, t, n, r) => {
  const o = n, { minimum: s, maximum: i, multipleOf: a, exclusiveMaximum: c, exclusiveMinimum: u, isInt: l } = J(e);
  o.type = l ? "integer" : "number";
  const h = typeof u == "number" && u >= (s ?? Number.NEGATIVE_INFINITY), m = typeof c == "number" && c <= (i ?? Number.POSITIVE_INFINITY), p = t.target === "draft-04" || t.target === "openapi-3.0";
  if (h ? p ? (o.minimum = u, o.exclusiveMinimum = !0) : o.exclusiveMinimum = u : typeof s == "number" && (o.minimum = s), m ? p ? (o.maximum = c, o.exclusiveMaximum = !0) : o.exclusiveMaximum = c : typeof i == "number" && (o.maximum = i), a) {
    const _ = /* @__PURE__ */ new Set();
    for (const k of a)
      Number.isFinite(k) && k !== 0 ? _.add(Math.abs(k)) : _e(e, t, o, r, `A multipleOf divisor of ${k} cannot be represented in JSON Schema`);
    const [w, ...y] = _;
    w !== void 0 && (o.multipleOf = w), y.length && (o.allOf = [...o.allOf ?? [], ...y.map((k) => ({ multipleOf: k }))]);
  }
}, Jl = (e, t, n, r) => {
  n.type = "boolean";
}, Gl = (e, t, n, r) => {
  n.not = {};
}, Xl = (e, t, n, r) => {
}, ql = (e, t, n, r) => {
  const o = e._zod.def, s = xt(o.entries);
  if (s.length === 0) {
    n.not = {};
    return;
  }
  s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), n.enum = s;
}, Ql = (e, t, n, r) => {
  const o = e._zod.def;
  if (o.values.length === 0) {
    n.not = {};
    return;
  }
  const s = [];
  for (const i of o.values)
    if (i === void 0) {
      if (_e(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof i == "bigint") {
      if (_e(e, t, n, r, "BigInt literals cannot be represented in JSON Schema"))
        return;
      s.push(Number(i));
    } else
      s.push(i);
  if (s.length !== 0) if (s.length === 1) {
    const i = s[0];
    n.type = i === null ? "null" : typeof i, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [i] : n.const = i;
  } else
    s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), s.every((i) => typeof i == "boolean") && (n.type = "boolean"), s.every((i) => i === null) && (n.type = "null"), n.enum = s;
}, ed = (e, t, n, r) => {
  _e(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, td = (e, t, n, r) => {
  _e(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, nd = (e, t, n, r) => {
  const o = n, s = e._zod.def, { minimum: i, maximum: a } = J(e);
  typeof i == "number" && (o.minItems = i), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = L(s.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
};
function Gt(e) {
  const t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Gt(t.out) : t.type === "catch" ? Gt(t.innerType) : e._zod.optin;
}
const rd = (e, t, n, r) => {
  const o = n, s = e._zod.def, i = s.shape;
  if (Object.getOwnPropertySymbols(i).length && _e(e, t, o, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  o.type = "object", o.properties = {};
  for (const u in i)
    ve(o.properties, u, L(i[u], t, {
      ...r,
      path: [...r.path, "properties", u]
    }));
  const c = [];
  for (const u of Object.keys(i)) {
    const l = s.shape[u];
    (t.io === "input" ? Gt(l) === void 0 : l._zod.optout === void 0) && c.push(u);
  }
  c.length > 0 && (o.required = c), s.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : s.catchall ? s.catchall && (o.additionalProperties = L(s.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, od = (e, t, n, r) => {
  const o = e._zod.def, s = o.inclusive === !1, i = o.options.map((a, c) => L(a, t, {
    ...r,
    path: [...r.path, s ? "oneOf" : "anyOf", c]
  }));
  s ? n.oneOf = i : n.anyOf = i;
}, sd = (e, t, n, r) => {
  const o = e._zod.def, s = L(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), i = L(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (u) => "allOf" in u && Object.keys(u).length === 1, c = [
    ...a(s) ? s.allOf : [s],
    ...a(i) ? i.allOf : [i]
  ];
  n.allOf = c, t.intersections.push(c);
}, id = (e, t, n, r) => {
  const o = e._zod.def, s = L(o.innerType, t, r), i = t.seen.get(e);
  t.target === "openapi-3.0" ? (i.ref = o.innerType, n.nullable = !0) : n.anyOf = [s, { type: "null" }];
}, ad = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, kn = /* @__PURE__ */ Symbol();
function Qo(e, t, n, r, o) {
  let s = !1;
  const i = JSON.stringify(e, (a, c) => typeof c != "bigint" ? c : (s = !0, null));
  return s ? (_e(t, n, r, o, "BigInt defaults cannot be represented in JSON Schema"), kn) : JSON.parse(i);
}
const cd = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  const i = Qo(o.defaultValue, e, t, n, r);
  i !== kn && (n.default = i);
}, ud = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  if (s.ref = o.innerType, t.io !== "input")
    return;
  const i = Qo(o.defaultValue, e, t, n, r);
  i !== kn && (n._prefault = i);
}, ld = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  let i;
  try {
    i = o.catchValue(void 0);
  } catch {
    _e(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = i;
}, dd = (e, t, n, r) => {
  const o = e._zod.def, s = o.in._zod.traits.has("$ZodTransform"), i = t.io === "input" ? s ? o.out : o.in : o.out;
  L(i, t, r);
  const a = t.seen.get(e);
  a.ref = i;
}, fd = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, n.readOnly = !0;
}, es = (e, t, n, r) => {
  const o = e._zod.def;
  L(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, _r = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function ct(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      const r = n(this);
      return Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 });
    }
  });
}
const hd = (e, t) => {
  Pa.init(e, t), e.name = "ZodError";
  const n = Object.getPrototypeOf(e);
  _r.has(n) || (_r.add(n), ct(n, "format", (r) => (o) => Aa(r, o)), ct(n, "flatten", (r) => (o) => Ca(r, o)), ct(n, "addIssue", (r) => (o) => {
    r.issues.push(o), r.message = JSON.stringify(r.issues, Ht, 2);
  }), ct(n, "addIssues", (r) => (o) => {
    r.issues.push(...o), r.message = JSON.stringify(r.issues, Ht, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, V = /* @__PURE__ */ f("ZodError", hd, void 0, {
  Parent: Error
}), pd = /* @__PURE__ */ bn(V), md = /* @__PURE__ */ yn(V), _d = /* @__PURE__ */ En(V), gd = /* @__PURE__ */ Sn(V), vd = /* @__PURE__ */ La(V), wd = /* @__PURE__ */ Fa(V), bd = /* @__PURE__ */ ja(V), yd = /* @__PURE__ */ Ua(V), Ed = /* @__PURE__ */ Wa(V), Sd = /* @__PURE__ */ xa(V), Od = /* @__PURE__ */ Ha(V), Id = /* @__PURE__ */ Ka(V);
function Td() {
  X.localeError || be(Bu());
}
function Rn() {
  X.memoizer || be({ memoizer: xu() });
}
const $ = /* @__PURE__ */ f("ZodType", (e, t) => (Td(), A.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    const t = this.def;
    return this.clone(H(t, {
      checks: [
        ...t.checks ?? [],
        ...e.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return we(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Of(e, t));
  },
  superRefine(e, t) {
    return this.check(If(e, t));
  },
  overwrite(e) {
    return this.check(/* @__PURE__ */ Le(e));
  },
  optional() {
    return wr(this);
  },
  exactOptional() {
    return df(this);
  },
  nullable() {
    return br(this);
  },
  nullish() {
    return wr(br(this));
  },
  nonoptional(e) {
    return gf(this, e);
  },
  array() {
    return j(this);
  },
  or(e) {
    return Pn([this, e]);
  },
  and(e) {
    return af(this, e);
  },
  transform(e) {
    return yr(this, lf(e));
  },
  default(e) {
    return pf(this, e);
  },
  prefault(e) {
    return _f(this, e);
  },
  catch(e) {
    return wf(this, e);
  },
  pipe(e) {
    return yr(this, e);
  },
  readonly() {
    return Ef(this);
  },
  describe(e) {
    const t = this.clone();
    return He.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0)
      return He.get(this);
    const t = this.clone();
    return He.add(t, e[0]), t;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(e, ...t) {
    return t.length === 0 ? e(this) : e(this, ...t);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return wo(this, "~standard", {
      ...ko(this),
      jsonSchema: {
        input: wt(this, "input"),
        output: wt(this, "output")
      }
    });
  },
  set "~standard"(e) {
    me(this, "~standard", e);
  },
  parse: function e(t, n) {
    return pd(this, t, n, { callee: e });
  },
  parseAsync: async function e(t, n) {
    return await md(this, t, n, { callee: e });
  },
  safeParse(e, t) {
    return _d(this, e, t);
  },
  async safeParseAsync(e, t) {
    return gd(this, e, t);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    me(this, "spa", e);
  },
  validate(e, t) {
    return Ma(this, e, t);
  },
  validateAsync(e, t) {
    return Za(this, e, t);
  },
  encode: function e(t, n) {
    return vd(this, t, n, { callee: e });
  },
  decode: function e(t, n) {
    return wd(this, t, n, { callee: e });
  },
  encodeAsync: async function e(t, n) {
    return await bd(this, t, n, { callee: e });
  },
  decodeAsync: async function e(t, n) {
    return await yd(this, t, n, { callee: e });
  },
  safeEncode(e, t) {
    return Ed(this, e, t);
  },
  safeDecode(e, t) {
    return Sd(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return Od(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Id(this, e, t);
  },
  toJSONSchema(e) {
    return Wl(this, {})(e);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return He.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), ts = /* @__PURE__ */ f(
  "_ZodString",
  (e, t) => {
    In.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Vl(e, n, r);
  },
  /* @__PURE__ */ bo({
    format: (e) => J(e).format ?? null,
    minLength: (e) => J(e).minimum ?? null,
    maxLength: (e) => J(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(/* @__PURE__ */ Tl(...e));
    },
    includes(...e) {
      return this.check(/* @__PURE__ */ Pl(...e));
    },
    startsWith(...e) {
      return this.check(/* @__PURE__ */ Nl(...e));
    },
    endsWith(...e) {
      return this.check(/* @__PURE__ */ Cl(...e));
    },
    min(...e) {
      return this.check(/* @__PURE__ */ vt(...e));
    },
    max(...e) {
      return this.check(/* @__PURE__ */ Wo(...e));
    },
    length(...e) {
      return this.check(/* @__PURE__ */ xo(...e));
    },
    nonempty(...e) {
      return this.check(/* @__PURE__ */ vt(1, ...e));
    },
    lowercase(e) {
      return this.check(/* @__PURE__ */ kl(e));
    },
    uppercase(e) {
      return this.check(/* @__PURE__ */ Rl(e));
    },
    trim() {
      return this.check(/* @__PURE__ */ $l());
    },
    normalize(...e) {
      return this.check(/* @__PURE__ */ Al(...e));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ zl());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ Ml());
    },
    slugify() {
      return this.check(/* @__PURE__ */ Dl());
    }
  })
), kd = /* @__PURE__ */ f("ZodString", (e, t) => {
  In.init(e, t), ts.init(e, t);
}, {
  email(e) {
    return this.check(/* @__PURE__ */ Gu(Ad, e));
  },
  url(e) {
    return this.check(/* @__PURE__ */ Uo(ns, e));
  },
  jwt(e) {
    return this.check(/* @__PURE__ */ _l(Jd, e));
  },
  emoji(e) {
    return this.check(/* @__PURE__ */ nl(Md, e));
  },
  guid(e) {
    return this.check(/* @__PURE__ */ Xu($d, e));
  },
  uuid(e) {
    return this.check(/* @__PURE__ */ qu(ut, e));
  },
  uuidv4(e) {
    return this.check(/* @__PURE__ */ Qu(ut, e));
  },
  uuidv6(e) {
    return this.check(/* @__PURE__ */ el(ut, e));
  },
  uuidv7(e) {
    return this.check(/* @__PURE__ */ tl(ut, e));
  },
  nanoid(e) {
    return this.check(/* @__PURE__ */ rl(Dd, e));
  },
  cuid(e) {
    return this.check(/* @__PURE__ */ ol(Zd, e));
  },
  cuid2(e) {
    return this.check(/* @__PURE__ */ sl(Ld, e));
  },
  ulid(e) {
    return this.check(/* @__PURE__ */ il(Fd, e));
  },
  base64(e) {
    return this.check(/* @__PURE__ */ hl(Bd, e));
  },
  base64url(e) {
    return this.check(/* @__PURE__ */ pl(Vd, e));
  },
  xid(e) {
    return this.check(/* @__PURE__ */ al(jd, e));
  },
  ksuid(e) {
    return this.check(/* @__PURE__ */ cl(Ud, e));
  },
  ipv4(e) {
    return this.check(/* @__PURE__ */ ul(Wd, e));
  },
  ipv6(e) {
    return this.check(/* @__PURE__ */ ll(xd, e));
  },
  cidrv4(e) {
    return this.check(/* @__PURE__ */ dl(Hd, e));
  },
  cidrv6(e) {
    return this.check(/* @__PURE__ */ fl(Kd, e));
  },
  e164(e) {
    return this.check(/* @__PURE__ */ ml(Yd, e));
  },
  datetime(e) {
    return this.check(/* @__PURE__ */ gl(Rd, e));
  },
  date(e) {
    return this.check(/* @__PURE__ */ vl(Pd, e));
  },
  time(e) {
    return this.check(/* @__PURE__ */ wl(Nd, e));
  },
  duration(e) {
    return this.check(/* @__PURE__ */ bl(Cd, e));
  }
});
function E(e) {
  return /* @__PURE__ */ Ju(kd, e);
}
const C = /* @__PURE__ */ f("ZodStringFormat", (e, t) => {
  P.init(e, t), ts.init(e, t);
}), Rd = /* @__PURE__ */ f("ZodISODateTime", (e, t) => {
  qc.init(e, t), C.init(e, t);
}), Pd = /* @__PURE__ */ f("ZodISODate", (e, t) => {
  Qc.init(e, t), C.init(e, t);
}), Nd = /* @__PURE__ */ f("ZodISOTime", (e, t) => {
  eu.init(e, t), C.init(e, t);
}), Cd = /* @__PURE__ */ f("ZodISODuration", (e, t) => {
  tu.init(e, t), C.init(e, t);
}), Ad = /* @__PURE__ */ f("ZodEmail", (e, t) => {
  Lc.init(e, t), C.init(e, t);
}), $d = /* @__PURE__ */ f("ZodGUID", (e, t) => {
  Dc.init(e, t), C.init(e, t);
}), ut = /* @__PURE__ */ f("ZodUUID", (e, t) => {
  Zc.init(e, t), C.init(e, t);
}), ns = /* @__PURE__ */ f("ZodURL", (e, t) => {
  Hc.init(e, t), C.init(e, t);
});
function zd(e) {
  return /* @__PURE__ */ Uo(ns, e);
}
const Md = /* @__PURE__ */ f("ZodEmoji", (e, t) => {
  Kc.init(e, t), C.init(e, t);
}), Dd = /* @__PURE__ */ f("ZodNanoID", (e, t) => {
  Bc.init(e, t), C.init(e, t);
}), Zd = /* @__PURE__ */ f("ZodCUID", (e, t) => {
  Vc.init(e, t), C.init(e, t);
}), Ld = /* @__PURE__ */ f("ZodCUID2", (e, t) => {
  Yc.init(e, t), C.init(e, t);
}), Fd = /* @__PURE__ */ f("ZodULID", (e, t) => {
  Jc.init(e, t), C.init(e, t);
}), jd = /* @__PURE__ */ f("ZodXID", (e, t) => {
  Gc.init(e, t), C.init(e, t);
}), Ud = /* @__PURE__ */ f("ZodKSUID", (e, t) => {
  Xc.init(e, t), C.init(e, t);
}), Wd = /* @__PURE__ */ f("ZodIPv4", (e, t) => {
  nu.init(e, t), C.init(e, t);
}), xd = /* @__PURE__ */ f("ZodIPv6", (e, t) => {
  ou.init(e, t), C.init(e, t);
}), Hd = /* @__PURE__ */ f("ZodCIDRv4", (e, t) => {
  su.init(e, t), C.init(e, t);
}), Kd = /* @__PURE__ */ f("ZodCIDRv6", (e, t) => {
  au.init(e, t), C.init(e, t);
}), Bd = /* @__PURE__ */ f("ZodBase64", (e, t) => {
  cu.init(e, t), C.init(e, t);
}), Vd = /* @__PURE__ */ f("ZodBase64URL", (e, t) => {
  lu.init(e, t), C.init(e, t);
}), Yd = /* @__PURE__ */ f("ZodE164", (e, t) => {
  du.init(e, t), C.init(e, t);
}), Jd = /* @__PURE__ */ f("ZodJWT", (e, t) => {
  hu.init(e, t), C.init(e, t);
}), rs = /* @__PURE__ */ f(
  "ZodNumber",
  (e, t) => {
    $o.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Yl(e, n, r, o), e.isFinite = !0;
  },
  /* @__PURE__ */ bo({
    minValue: (e) => {
      const { minimum: t, exclusiveMinimum: n } = J(e);
      return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (e) => {
      const { maximum: t, exclusiveMaximum: n } = J(e);
      return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY);
    },
    isInt: (e) => {
      const { isInt: t, multipleOf: n } = J(e);
      return !!t || !!n?.some(Number.isSafeInteger);
    },
    format: (e) => J(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(/* @__PURE__ */ ar(e, t));
    },
    gte(e, t) {
      return this.check(/* @__PURE__ */ $t(e, t));
    },
    min(e, t) {
      return this.check(/* @__PURE__ */ $t(e, t));
    },
    lt(e, t) {
      return this.check(/* @__PURE__ */ ir(e, t));
    },
    lte(e, t) {
      return this.check(/* @__PURE__ */ At(e, t));
    },
    max(e, t) {
      return this.check(/* @__PURE__ */ At(e, t));
    },
    int(e) {
      return this.check(gr(e));
    },
    safe(e) {
      return this.check(gr(e));
    },
    positive(e) {
      return this.check(/* @__PURE__ */ ar(0, e));
    },
    nonnegative(e) {
      return this.check(/* @__PURE__ */ $t(0, e));
    },
    negative(e) {
      return this.check(/* @__PURE__ */ ir(0, e));
    },
    nonpositive(e) {
      return this.check(/* @__PURE__ */ At(0, e));
    },
    multipleOf(e, t) {
      return this.check(/* @__PURE__ */ cr(e, t));
    },
    step(e, t) {
      return this.check(/* @__PURE__ */ cr(e, t));
    },
    finite() {
      return this;
    }
  })
);
function T(e) {
  return /* @__PURE__ */ yl(rs, e);
}
const Gd = /* @__PURE__ */ f("ZodNumberFormat", (e, t) => {
  pu.init(e, t), rs.init(e, t);
});
function gr(e) {
  return /* @__PURE__ */ El(Gd, e);
}
const Xd = /* @__PURE__ */ f("ZodBoolean", (e, t) => {
  mu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Jl(e, n, r);
});
function kt(e) {
  return /* @__PURE__ */ Sl(Xd, e);
}
const qd = /* @__PURE__ */ f("ZodUnknown", (e, t) => {
  _u.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Xl();
});
function vr() {
  return /* @__PURE__ */ Ol(qd);
}
const Qd = /* @__PURE__ */ f("ZodNever", (e, t) => {
  gu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Gl(e, n, r);
});
function ef(e) {
  return /* @__PURE__ */ Il(Qd, e);
}
const tf = /* @__PURE__ */ f("ZodArray", (e, t) => {
  Rn(), bu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => nd(e, n, r, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(/* @__PURE__ */ vt(e, t));
  },
  nonempty(e) {
    return this.check(/* @__PURE__ */ vt(1, e));
  },
  max(e, t) {
    return this.check(/* @__PURE__ */ Wo(e, t));
  },
  length(e, t) {
    return this.check(/* @__PURE__ */ xo(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function j(e, t) {
  return /* @__PURE__ */ Zl(tf, e, t);
}
const nf = /* @__PURE__ */ f("ZodObject", (e, t) => {
  Rn(), Su.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => rd(e, n, r, o), ya(e, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return Oe(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(H(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(H(this._zod.def, { catchall: vr() }));
  },
  loose() {
    return this.clone(H(this._zod.def, { catchall: vr() }));
  },
  strict() {
    return this.clone(H(this._zod.def, { catchall: ef() }));
  },
  strip() {
    return this.clone(H(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return la(this, e);
  },
  safeExtend(e) {
    return da(this, e);
  },
  merge(e) {
    return fa(this, e);
  },
  pick(e) {
    return ca(this, e);
  },
  omit(e) {
    return ua(this, e);
  },
  partial(...e) {
    return Wn(ss, this, e[0]);
  },
  exactPartial(...e) {
    return Wn(is, this, e[0], "exactPartial");
  },
  required(...e) {
    return ha(as, this, e[0]);
  }
});
function S(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...g(t)
  };
  return new nf(n);
}
const os = /* @__PURE__ */ f("ZodUnion", (e, t) => {
  Do.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => od(e, n, r, o), e.options = t.options;
});
function Pn(e, t) {
  return new os({
    type: "union",
    options: e,
    ...g(t)
  });
}
const rf = /* @__PURE__ */ f("ZodDiscriminatedUnion", (e, t) => {
  os.init(e, t), Iu.init(e, t);
});
function of(e, t, n) {
  return new rf({
    type: "union",
    options: t,
    discriminator: e,
    ...g(n)
  });
}
const sf = /* @__PURE__ */ f("ZodIntersection", (e, t) => {
  Tu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => sd(e, n, r, o);
});
function af(e, t) {
  return new sf({
    type: "intersection",
    left: e,
    right: t
  });
}
const Xt = /* @__PURE__ */ f("ZodEnum", (e, t) => {
  ku.init(e, t), $.init(e, t), e._zod.processJSONSchema = (r, o, s) => ql(e, r, o), e.enum = t.entries, e.options = [...e._zod.values];
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const s = {};
    for (const i of r)
      if (n.has(i))
        s[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Xt({
      ...t,
      checks: [],
      ...g(o),
      entries: s
    });
  }, e.exclude = (r, o) => {
    const s = { ...t.entries };
    for (const i of r)
      if (n.has(i))
        delete s[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Xt({
      ...t,
      checks: [],
      ...g(o),
      entries: s
    });
  };
});
function Oe(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new Xt({
    type: "enum",
    entries: n,
    ...g(t)
  });
}
const cf = /* @__PURE__ */ f("ZodLiteral", (e, t) => {
  Ru.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ql(e, n, r, o), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function lt(e, t) {
  return new cf({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...g(t)
  });
}
const uf = /* @__PURE__ */ f("ZodTransform", (e, t) => {
  Rn(), Pu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => td(e, n, r, o), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new yo(e.constructor.name);
    n.addIssue = (s) => {
      if (typeof s == "string")
        n.issues.push(Ge(s, n.value, t));
      else {
        const i = s;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = n.value), i.inst ?? (i.inst = e), n.issues.push(Ge(i));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((s) => (n.value = s, n)) : (n.value = o, n);
  };
});
function lf(e) {
  return new uf({
    type: "transform",
    transform: e
  });
}
const ss = /* @__PURE__ */ f("ZodOptional", (e, t) => {
  Zo.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => es(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function wr(e) {
  return new ss({
    type: "optional",
    innerType: e
  });
}
const is = /* @__PURE__ */ f("ZodExactOptional", (e, t) => {
  Nu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => es(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function df(e) {
  return new is({
    type: "optional",
    innerType: e
  });
}
const ff = /* @__PURE__ */ f("ZodNullable", (e, t) => {
  Cu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => id(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function br(e) {
  return new ff({
    type: "nullable",
    innerType: e
  });
}
const hf = /* @__PURE__ */ f("ZodDefault", (e, t) => {
  Au.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => cd(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function pf(e, t) {
  return new hf({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : po(t);
    }
  });
}
const mf = /* @__PURE__ */ f("ZodPrefault", (e, t) => {
  $u.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => ud(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function _f(e, t) {
  return new mf({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : po(t);
    }
  });
}
const as = /* @__PURE__ */ f("ZodNonOptional", (e, t) => {
  zu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => ad(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function gf(e, t) {
  return new as({
    type: "nonoptional",
    innerType: e,
    ...g(t)
  });
}
const vf = /* @__PURE__ */ f("ZodCatch", (e, t) => {
  Mu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => ld(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function wf(e, t) {
  return new vf({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : Sa(t)
  });
}
const bf = /* @__PURE__ */ f("ZodPipe", (e, t) => {
  Du.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => dd(e, n, r, o), e.in = t.in, e.out = t.out;
});
function yr(e, t) {
  return new bf({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const yf = /* @__PURE__ */ f("ZodReadonly", (e, t) => {
  Zu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => fd(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Ef(e) {
  return new yf({
    type: "readonly",
    innerType: e
  });
}
const Sf = /* @__PURE__ */ f("ZodCustom", (e, t) => {
  Lu.init(e, t), $.init(e, t), e._zod.processJSONSchema = (n, r, o) => ed(e, n, r, o);
});
function Of(e, t = {}) {
  return /* @__PURE__ */ Ll(Sf, e, t);
}
function If(e, t) {
  return /* @__PURE__ */ Fl(e, t);
}
const Tf = ["sleep", "low", "normal", "high"], kf = ["offline", "error", "sleep", "low", "normal", "high"], Rf = ["hashrate", "power"], qt = ["1m", "5m", "30m", "3h", "1d"], Xe = Oe(Tf), Pf = Oe(kf), Nf = Oe(Rf), Qt = Oe(qt), D = T().nonnegative(), cs = 200, Nn = T().min(0).max(cs), Me = T().int().nonnegative(), us = S({
  offline: T().int().nonnegative(),
  error: T().int().nonnegative(),
  sleep: T().int().nonnegative(),
  low: T().int().nonnegative(),
  normal: T().int().nonnegative(),
  high: T().int().nonnegative(),
  empty: T().int().nonnegative()
});
S({
  statusCode: T().int(),
  error: E(),
  message: E()
});
const Cf = S({
  /** The app package's version. */
  version: E(),
  /**
   * Where npm got this install: `owner/repo#ref` for a git install, the
   * registry's host for a published one, "local" for a path install, or
   * "checkout" when the app runs from its own repository. Never a credential
   * or a path: see plugin/lib/build-info.js.
   */
  installedFrom: E(),
  /** First 8 hex of sha256 over the served `ui/` bundle, to match a build without trusting its version. */
  bundle: E()
}), Af = S({
  siteName: E(),
  /** False on the hosted demo: the UI shows live data but disables every command. */
  commandsEnabled: kt(),
  /** Where the hosted demo's "Download the App" button points; null shows no button. */
  downloadUrl: zd({ protocol: /^https?$/ }).nullable(),
  app: Cf
}), $f = S({
  miners: S({
    total: T().int().nonnegative(),
    online: T().int().nonnegative(),
    error: T().int().nonnegative(),
    offline: T().int().nonnegative()
  }),
  hashrateThs: D,
  powerW: D
}), zf = S({
  id: E(),
  name: E(),
  containerId: E(),
  hashrateThs: D,
  powerW: D,
  minerStatus: us
}), ls = S({
  id: E(),
  name: E(),
  /** Miner model shown under the container name, e.g. "MicroBT WhatsMiner M56". */
  model: E(),
  hashrateThs: D,
  powerW: D,
  /** The container-wide power mode; null when its miners run in mixed modes. */
  powerMode: Xe.nullable(),
  /** The container-wide power percentage; null when mixed. */
  powerPct: Nn.nullable(),
  /** Power modes every miner in the container accepts (vendors differ). */
  supportedPowerModes: j(Xe),
  minerStatus: us,
  /**
   * The container's ambient temperature, from its layout `envDeviceId`; null
   * when it names none or the device has no reading.
   */
  envTempC: T().nullable(),
  racks: j(zf)
}), Mf = S({ containers: j(ls) }), Df = 1e3, Zf = 288, en = {
  metric: Nf,
  interval: Qt,
  /** Narrow the series to one container; without it the series is site-wide. */
  containerId: E().optional(),
  /** Narrow the series to one rack. */
  rackId: E().optional()
}, ds = T().int().min(1).max(Df);
S({
  ...en,
  limit: ds.optional(),
  start: Me.optional(),
  end: Me.optional()
});
Pn([
  S({ ...en, limit: ds.optional() }),
  S({ ...en, start: Me, end: Me })
]);
const Er = S({ ts: Me, value: D }), Lf = of("metric", [
  S({
    metric: lt("hashrate"),
    interval: Qt,
    unit: lt("TH/s"),
    points: j(Er),
    /** Nominal hashrate of the same scope, TH/s. */
    nominal: D
  }),
  S({
    metric: lt("power"),
    interval: Qt,
    unit: lt("W"),
    points: j(Er)
  })
]), Ff = S({
  id: E(),
  name: E(),
  containerId: E(),
  powerW: D,
  /** Hashrate of the miners behind this meter. */
  hashrateThs: D,
  miners: T().int().nonnegative()
}), jf = S({
  id: E(),
  powerW: D,
  /** False when the meter reported nothing: `powerW` is then 0, not a reading. */
  online: kt()
}), Uf = S({
  /**
   * The meter of the whole site, or null when the layout names no
   * `siteMeterDeviceId`: nothing then measures what the containers do not, so
   * the site's own total is unknown rather than 0.
   */
  siteMeter: jf.nullable(),
  /**
   * Site total consumption: the layout's site meter, else the container
   * meters' sum. Site efficiency = this / hashrate.
   */
  siteMeterPowerW: D,
  /** Sum of the miners' own power readings. Miners efficiency = this / hashrate. */
  minersPowerW: D,
  hashrateThs: D,
  meters: j(Ff)
}), fs = S({
  id: E(),
  serial: E(),
  ip: E(),
  containerId: E(),
  rackId: E(),
  /** Socket position in the rack, e.g. "1-1-3". */
  position: E(),
  status: Pf,
  powerMode: Xe,
  /**
   * Power percentage: the worker's reading, or else the last value the app
   * applied; null when neither is known.
   */
  powerPct: Nn.nullable(),
  supportedPowerModes: j(Xe),
  hashrateThs: D,
  powerW: D,
  frequencyMhz: D,
  inletTempC: T(),
  /** Its container's `envTempC`: the container's reading, not the miner's. */
  envTempC: T().nullable(),
  chipTempC: T(),
  uptimeS: D,
  /** Last successful poll. */
  lastUpdate: Me
}), Wf = S({
  container: ls.pick({
    id: !0,
    name: !0,
    model: !0,
    hashrateThs: !0,
    powerW: !0
  }),
  racks: j(
    S({
      id: E(),
      name: E(),
      sockets: j(
        S({
          position: E(),
          miner: fs.nullable(),
          /**
           * The socket's current from its container's PDU, in A; null when the
           * socket names no PDU socket or the PDU has no reading for it.
           */
          currentA: T().nullable(),
          /** Whether the PDU powers the socket; null as for `currentA`. Never guessed. */
          enabled: kt().nullable()
        })
      )
    })
  )
}), Cn = 200, xf = [
  "position",
  "serial",
  "ip",
  "container",
  "status",
  "efficiency",
  "hashrate",
  "power"
], Hf = Oe(xf), Kf = ["asc", "desc"], Bf = Oe(Kf);
S({
  containerId: E().optional(),
  /** Matches id, serial, IP or position. */
  search: E().optional(),
  /** 1-based. */
  page: T().int().positive().optional(),
  /** Default {@link MINERS_DEFAULT_PAGE_SIZE}. */
  pageSize: T().int().min(1).max(Cn).optional(),
  /** Orders every matching miner before paging; default `position`. */
  sort: Hf.optional(),
  /** Default `asc`. A miner with no hashrate has no efficiency: those sort last either way. */
  direction: Bf.optional()
});
const hs = S({
  items: j(fs),
  total: T().int().nonnegative(),
  page: T().int().positive(),
  pageSize: T().int().positive()
}), ps = Pn([
  S({ containerId: E() }),
  S({ minerIds: j(E()).min(1) })
]), Vf = S({
  target: ps,
  mode: Xe
}), Yf = S({ target: ps, pct: Nn }), Jf = S({
  accepted: kt(),
  minerCount: T().int().nonnegative()
}), Gf = S({
  /** Position in the rack, e.g. "1-3". Unique within the rack. */
  position: E().min(1),
  /** The MDK device in this socket; null for an empty socket. Unique across the site. */
  deviceId: E().min(1).nullable(),
  /**
   * The PDU socket feeding this socket, as the container's Worker names it
   * (Bitdeer: pdu "1-1", socket "a1"). Both or neither; unique within the
   * container, and only in a container that names its `containerDeviceId`.
   */
  pdu: E().min(1).nullable().optional(),
  socket: E().min(1).nullable().optional()
}), Xf = S({
  /** Unique across the site. */
  id: E().min(1),
  name: E().min(1),
  sockets: j(Gf)
}), qf = S({
  /** Unique across the site. */
  id: E().min(1),
  name: E().min(1),
  /** Miner model shown under the container name, e.g. "MicroBT WhatsMiner M56". */
  model: E().min(1),
  /** Nominal hashrate of one miner in this container, TH/s. */
  nominalHashrateThs: D,
  /** The power meter device behind this container; null when it has none. */
  meterDeviceId: E().min(1).nullable(),
  /**
   * The device reporting the container's ambient temperature: the container's
   * own Worker, or a sensor. Several containers may name one site sensor.
   * Absent or null: the container has none.
   */
  envDeviceId: E().min(1).nullable().optional(),
  /**
   * The container's own Worker, which reports its PDU sockets (current, on/off).
   * May be the same device as `envDeviceId`; one per container. Absent or null:
   * the container has none.
   */
  containerDeviceId: E().min(1).nullable().optional(),
  racks: j(Xf)
}), Te = (e, t, n, r) => {
  const o = /* @__PURE__ */ new Set();
  n.forEach((s, i) => {
    o.has(s) && e.addIssue({ code: "custom", message: `duplicate ${t} "${s}"`, path: [...r, i] }), o.add(s);
  });
};
S({
  /**
   * The meter of the whole site, cooling included (e.g. a DCS reading the
   * site main meter); its reading is the site's total consumption. Absent
   * or null: the total is the container meters' sum.
   */
  siteMeterDeviceId: E().min(1).nullable().optional(),
  containers: j(qf)
}).superRefine((e, t) => {
  Te(
    t,
    "container id",
    e.containers.map((o) => o.id),
    ["containers"]
  ), Te(
    t,
    "rack id",
    e.containers.flatMap((o) => o.racks.map((s) => s.id)),
    ["containers"]
  ), e.containers.forEach((o, s) => {
    o.racks.forEach((i, a) => {
      Te(
        t,
        "socket position",
        i.sockets.map((c) => c.position),
        ["containers", s, "racks", a, "sockets"]
      );
    });
  });
  const n = [
    ...e.siteMeterDeviceId == null ? [] : [e.siteMeterDeviceId],
    ...e.containers.flatMap((o) => [
      ...o.meterDeviceId === null ? [] : [o.meterDeviceId],
      ...o.racks.flatMap(
        (s) => s.sockets.flatMap((i) => i.deviceId === null ? [] : [i.deviceId])
      )
    ])
  ];
  Te(t, "device id", n, ["containers"]);
  const r = new Set(n);
  e.containers.forEach((o, s) => {
    o.envDeviceId != null && r.has(o.envDeviceId) && t.addIssue({
      code: "custom",
      message: `env device "${o.envDeviceId}" is also a miner or a meter`,
      path: ["containers", s, "envDeviceId"]
    }), o.containerDeviceId != null && r.has(o.containerDeviceId) && t.addIssue({
      code: "custom",
      message: `container device "${o.containerDeviceId}" is also a miner or a meter`,
      path: ["containers", s, "containerDeviceId"]
    });
    const i = [];
    o.racks.forEach((a, c) => {
      a.sockets.forEach((u, l) => {
        const h = ["containers", s, "racks", c, "sockets", l];
        u.pdu == null != (u.socket == null) ? t.addIssue({ code: "custom", message: "pdu and socket go together", path: h }) : u.pdu != null && u.socket != null && (o.containerDeviceId == null && t.addIssue({
          code: "custom",
          message: "a PDU socket needs the container's containerDeviceId",
          path: h
        }), i.push(`${u.pdu} / ${u.socket}`));
      });
    }), Te(t, "PDU socket", i, ["containers", s, "racks"]);
  }), Te(
    t,
    "container device",
    e.containers.flatMap((o) => o.containerDeviceId == null ? [] : [o.containerDeviceId]),
    ["containers"]
  );
});
const ms = "op-centre-lite", _s = [ms, "live"], Ie = {
  /** The site config; it only changes with a restart, so it is not live. */
  config: (e) => [ms, "config", e],
  /** A read of live site data, by what it reads and its URL. */
  live: (e, t) => [..._s, e, t]
}, ce = {
  CONFIG: "/api/config",
  SITE_SUMMARY: "/api/site/summary",
  CONTAINERS: "/api/containers",
  HISTORY: "/api/history",
  POWER_METERS: "/api/power-meters",
  MINERS: "/api/miners",
  POWER_MODE: "/api/commands/power-mode",
  POWER_PCT: "/api/commands/power-pct"
}, Qf = (e) => `/api/containers/${encodeURIComponent(e)}/layout`, eh = (e) => `/api/miners/${encodeURIComponent(e)}/logs`, et = () => {
  const { apiUrl: e } = q(), t = e(ce.CONFIG);
  return Se({
    queryKey: Ie.config(t),
    queryFn: () => ue(t, (r) => Af.parse(r)),
    staleTime: Number.POSITIVE_INFINITY
  }).data;
}, gs = () => et()?.commandsEnabled !== !1 ? null : /* @__PURE__ */ d("p", { className: "op-centre-lite-demo-banner", role: "status", children: "This hosted demo shows live data but can't send commands to miners. Download and run it locally to change power modes." }), th = () => {
  const e = et();
  return e?.commandsEnabled !== !1 || e.downloadUrl === null ? null : /* @__PURE__ */ v(
    "a",
    {
      className: "op-centre-lite-download-app",
      href: e.downloadUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      children: [
        /* @__PURE__ */ d(ti, {}),
        "Download the App"
      ]
    }
  );
}, De = ({
  title: e,
  subtitle: t,
  actions: n,
  className: r,
  demoNotice: o = "header",
  children: s
}) => /* @__PURE__ */ v(
  "section",
  {
    className: r === void 0 ? "op-centre-lite-page" : `op-centre-lite-page ${r}`,
    children: [
      /* @__PURE__ */ v("header", { className: "op-centre-lite-page__header", children: [
        /* @__PURE__ */ v("div", { children: [
          /* @__PURE__ */ d(fe, { variant: "heading1", children: e }),
          t === void 0 ? null : typeof t == "string" ? /* @__PURE__ */ d("p", { className: "op-centre-lite-page__subtitle", children: t }) : t
        ] }),
        /* @__PURE__ */ v("div", { className: "op-centre-lite-page__actions", children: [
          n,
          /* @__PURE__ */ d(th, {})
        ] })
      ] }),
      o === "header" ? /* @__PURE__ */ d(gs, {}) : null,
      s
    ]
  }
), b = {
  LOADING: "loading",
  ERROR: "error",
  READY: "ready"
}, nh = { datasets: [] }, rh = (e) => ({
  ...e,
  datasets: e.datasets.map(
    (t) => t.lineStyle === "dashed" ? {
      ...t,
      legendIcon: /* @__PURE__ */ d("span", { className: "op-centre-lite-legend-dash", style: { color: t.borderColor } })
    } : t
  )
}), bt = ({
  title: e,
  view: t,
  toggle: n,
  axisFormat: r,
  beginAtZero: o = !1
}) => {
  const s = t.status === b.READY ? t.chart : void 0, i = le(() => s === void 0 ? nh : rh(s), [s]);
  if (t.status === b.ERROR)
    return /* @__PURE__ */ d(G, { title: `Could not load ${e.toLowerCase()}`, error: t.message });
  const a = t.status === b.READY && t.stale;
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-history", "data-stale": a, "aria-busy": a, children: [
    a ? /* @__PURE__ */ d(xr, { className: "op-centre-lite-history__loader" }) : null,
    /* @__PURE__ */ d(
      ni,
      {
        title: e,
        data: i,
        isLoading: t.status === b.LOADING,
        timelineOptions: n?.options,
        timeline: n?.value,
        onTimelineChange: n?.onChange,
        chartProps: {
          customDateFormat: r,
          disableAutoRange: !0,
          beginAtZero: o
        },
        detailLegends: !0,
        minHeight: 280
      }
    )
  ] });
}, qe = {
  "1m": rt.ONE_MIN,
  "5m": 5 * rt.ONE_MIN,
  "30m": 30 * rt.ONE_MIN,
  "3h": 180 * rt.ONE_MIN,
  "1d": oo
}, An = {
  /** A fixed range the operator picked. */
  RANGE: "range"
}, vs = (e, t, n) => Math.floor(n / qe[e]) - Math.floor(t / qe[e]) + 1, oh = (e) => e.kind === An.RANGE && e.end - e.start > oo, sh = ({ containerId: e, rackId: t }) => ({
  containerId: e,
  ...t === void 0 ? {} : { rackId: t }
}), ws = [
  "5m",
  "30m",
  "3h",
  "1d"
], Sr = "5m", bs = {
  "5m": "1m",
  "30m": "1m",
  "3h": "5m",
  "1d": "30m"
}, ih = (e) => qe[e] / qe[bs[e]] + 1, Or = (e, t, n) => ({
  metric: e,
  interval: bs[t],
  limit: ih(t)
}), ah = (e, t, n, r) => ({
  metric: e,
  interval: t,
  ...sh(r),
  start: n.start,
  end: n.end
}), ch = (e, t) => {
  const n = qe[e.interval];
  if ("start" in e) {
    const s = Math.floor(e.start / n);
    return Array.from(
      { length: vs(e.interval, e.start, e.end) },
      (i, a) => (s + a) * n
    );
  }
  const r = e.limit ?? Zf, o = Math.floor(t / n) * n;
  return Array.from({ length: r }, (s, i) => o - (r - 1 - i) * n);
}, uh = 100, lh = (e) => qt.find(
  (t) => vs(t, e.start, e.end) <= uh
) ?? qt.at(-1) ?? "1d", dh = 7, zt = (e) => {
  const t = new Date(e);
  t.setDate(t.getDate() - (dh - 1)), t.setHours(0, 0, 0, 0);
  const n = new Date(e);
  return n.setHours(23, 59, 59, 999), { kind: An.RANGE, start: t.getTime(), end: n.getTime() };
}, fh = (e, t, n) => {
  const r = new Date(e);
  r.setHours(0, 0, 0, 0);
  const o = new Date(t);
  return o.setHours(23, 59, 59, 999), {
    kind: An.RANGE,
    start: r.getTime(),
    end: Math.min(o.getTime(), n)
  };
}, hh = 404, ph = 501, mh = /* @__PURE__ */ new Set([500, 502, 503, 504]), Q = (e, t) => e instanceof Bi ? `${t} answered with a body that does not match the contract.` : e instanceof Ne && e.status === hh ? `Nothing serves ${t} (HTTP 404). Is the app's backend running?` : e instanceof Ne && e.status === ph ? `This site does not offer ${t} (HTTP 501).` : e instanceof Ne && mh.has(e.status) ? `The app's backend is not reachable (HTTP ${e.status}). Try again in a moment.` : e instanceof Error ? e.message : String(e), ke = Z.HASHRATE_PH, Ue = Z.POWER_MW, ys = (e, t, n, r = []) => {
  const o = new Map(r.map((s) => [s, null]));
  for (const s of e) o.set(s.ts, ri(t(s.value), n));
  return [...o.entries()].sort(([s], [i]) => s - i).map(([s, i]) => ({ x: s, y: i }));
}, Es = (e) => e.flatMap((t) => t.y === null ? [] : [t.y]), Ss = (e, t, n) => e.length === 0 ? void 0 : oi(
  si(e),
  (r) => `${M(r, n)} ${t}`
), Os = (e) => e.at(-1), Y = { SITE: "site", CONTAINER: "container", RACK: "rack" }, _h = (e) => e.rackId !== void 0 ? Y.RACK : e.containerId !== void 0 ? Y.CONTAINER : Y.SITE, gh = {
  [Y.SITE]: "Site Hash Rate",
  [Y.CONTAINER]: "Container Hash Rate",
  [Y.RACK]: "Rack Hash Rate"
}, vh = {
  [Y.SITE]: "Miners Consumption",
  [Y.CONTAINER]: "Container Consumption",
  [Y.RACK]: "Rack Consumption"
}, wh = (e, t = Y.SITE, n) => {
  const r = ys(e.points, he, ke, n), o = Es(r), s = he(e.nominal), i = Os(o), a = {
    label: gh[t],
    borderColor: Ft.secondaryOrange,
    data: r
  };
  i !== void 0 && (a.currentValue = {
    value: M(i, ke),
    unit: N.HASHRATE_PH_S
  });
  const c = {
    yTicksFormatter: (l) => M(l, ke),
    priceFormatter: (l) => M(l, ke),
    datasets: [
      a,
      {
        label: "Nominal Hash Rate",
        borderColor: Ft.grey,
        lineStyle: "dashed",
        data: r.map((l) => ({ x: l.x, y: s })),
        currentValue: {
          value: M(s, ke),
          unit: N.HASHRATE_PH_S
        }
      }
    ]
  }, u = Ss(o, N.HASHRATE_PH_S, ke);
  return u !== void 0 && (c.minMaxAvg = u), c;
}, bh = (e, t = Y.SITE, n) => {
  const r = ys(e.points, jt, Ue, n), o = Es(r), s = Os(o), i = {
    label: vh[t],
    borderColor: Ft.secondaryOrange,
    data: r
  };
  s !== void 0 && (i.currentValue = { value: M(s, Ue), unit: N.POWER_MW });
  const a = {
    yTicksFormatter: (u) => M(u, Ue),
    priceFormatter: (u) => M(u, Ue),
    datasets: [i]
  }, c = Ss(o, N.POWER_MW, Ue);
  return c !== void 0 && (a.minMaxAvg = c), a;
}, yh = 6e4, Eh = (e) => {
  const t = new URLSearchParams({ metric: e.metric, interval: e.interval });
  return "start" in e ? (t.set("start", String(e.start)), t.set("end", String(e.end))) : e.limit !== void 0 && t.set("limit", String(e.limit)), e.containerId !== void 0 && t.set("containerId", e.containerId), e.rackId !== void 0 && t.set("rackId", e.rackId), t;
}, Sh = (e, t) => !("start" in e) || e.end > t, tn = (e) => {
  const { apiUrl: t } = q(), n = `${t(ce.HISTORY)}?${Eh(e).toString()}`, r = Se({
    queryKey: Ie.live("history", n),
    // The window's buckets are counted when the answer comes in and travel with
    // it: a previous answer shown while a new window loads keeps its own
    // buckets. They are counted on the browser's clock while the plugin counts
    // on its own; both are epoch-aligned, so they line up, and a skewed browser
    // clock only adds or drops a few empty buckets at the end of the chart.
    queryFn: async () => ({ history: await ue(n, (c) => Lf.parse(c)), buckets: ch(e, Date.now()) }),
    refetchInterval: Sh(e, Date.now()) ? yh : !1,
    placeholderData: (a) => a
  }), o = r.data, s = _h(e), i = le(() => {
    if (o === void 0) return;
    const { history: a, buckets: c } = o;
    return a.metric === "hashrate" ? wh(a, s, c) : bh(a, s, c);
  }, [o, s]);
  return i !== void 0 ? { status: b.READY, chart: i, stale: r.isPlaceholderData } : r.isError ? { status: b.ERROR, message: Q(r.error, n) } : { status: b.LOADING };
}, Oh = "dd/MM", Ih = "HH:mm", Ir = (e, t, n) => ({
  view: tn(ah(e, lh(t), t, n)),
  axisFormat: oh(t) ? Oh : Ih
}), Th = (e) => ({
  from: new Date(e.start),
  to: new Date(e.end)
}), kh = 1e3, Rh = (e) => {
  const [t, n] = K(void 0), [r, o] = K(void 0), [s, i] = K(void 0), [a, c] = K(() => zt(Date.now()));
  Et(() => {
    if (r !== void 0) return;
    const _ = setTimeout(
      () => c(zt(Date.now())),
      Math.max(0, a.end - Date.now()) + kh
    );
    return () => clearTimeout(_);
  }, [r, a]);
  const u = r?.historyWindow ?? a, l = { containerId: e.container.id, rackId: t }, h = Ir("hashrate", u, l), m = Ir("power", u, l), p = (_) => {
    _?.from !== void 0 && _.to !== void 0 ? (o({ range: _, historyWindow: fh(_.from, _.to, Date.now()) }), i(void 0)) : _ === void 0 ? (o(void 0), i(void 0), c(zt(Date.now()))) : i(_);
  };
  return {
    rackId: t,
    onRackChange: n,
    range: s ?? r?.range ?? Th(a),
    onRangeChange: p,
    hashrate: h,
    power: m
  };
}, Mt = "all", Ph = "dd/MM/yy", Nh = ({ layout: e }) => {
  const t = Rh(e);
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-charts", children: [
    /* @__PURE__ */ v("div", { className: "op-centre-lite-charts__toolbar", children: [
      /* @__PURE__ */ d(
        ii,
        {
          selected: t.range,
          onSelect: t.onRangeChange,
          dateFormat: Ph,
          triggerClassName: "op-centre-lite-charts__range"
        }
      ),
      /* @__PURE__ */ v(
        an,
        {
          value: t.rackId ?? Mt,
          onValueChange: (n) => t.onRackChange(n === Mt ? void 0 : n),
          children: [
            /* @__PURE__ */ d(cn, { "aria-label": "Rack", className: "op-centre-lite-charts__rack", children: /* @__PURE__ */ d(un, {}) }),
            /* @__PURE__ */ v(ln, { children: [
              /* @__PURE__ */ d(Ve, { value: Mt, children: "All Racks" }),
              e.racks.map((n) => /* @__PURE__ */ d(Ve, { value: n.id, children: n.name }, n.id))
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d(bt, { title: "Hash Rate", ...t.hashrate }),
    /* @__PURE__ */ d(bt, { title: "Power Consumption", ...t.power, beginAtZero: !0 })
  ] });
}, Ch = 403, Ah = (e, t, n) => ({
  variant: "error",
  title: `Could not change ${n}`,
  description: e instanceof Ne && e.status === Ch ? ai : Q(e, t)
}), $h = [3e3, 6e3, 9e3], zh = (e) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(e)
}), Is = (e) => {
  const { apiUrl: t } = q(), n = Xs(), { notifySuccess: r, notifyInfo: o, notifyWarning: s, notifyError: i } = Hr(), [a] = K(() => /* @__PURE__ */ new Set()), c = ao(() => {
    for (const p of a) clearTimeout(p);
    a.clear();
  }, [a]);
  Et(() => c, [c]);
  const u = ({ variant: p, title: _, description: w }) => {
    const y = {
      success: r,
      info: o,
      warning: s,
      error: i
    }[p];
    y(_, w);
  }, l = (p) => t(p.kind === "mode" ? ce.POWER_MODE : ce.POWER_PCT), h = qs({
    mutationFn: ({ choice: p, target: _ }) => ue(
      l(p),
      (w) => Jf.parse(w),
      zh(
        p.kind === "mode" ? Vf.parse({ target: _, mode: p.mode }) : Yf.parse({ target: _, pct: p.pct })
      )
    ),
    onSuccess: (p, { choice: _ }) => u(ci(p, e, _)),
    onError: (p, { choice: _ }) => u(Ah(p, l(_), e)),
    onSettled: () => {
      const p = () => {
        n.invalidateQueries({ queryKey: _s });
      };
      p();
      for (const _ of $h) {
        const w = setTimeout(() => {
          a.delete(w), p();
        }, _);
        a.add(w);
      }
    }
  });
  return { send: (p, _) => {
    c(), h.mutate({ choice: p, target: _ });
  }, sending: h.isPending };
}, Mh = (e) => "containerId" in e ? { kind: Ut.CONTAINER } : { kind: Ut.MINERS, minerIds: e.minerIds }, Ts = ({
  target: e,
  targetName: t,
  supportedPowerModes: n,
  currentMode: r,
  currentPct: o,
  className: s,
  withPct: i = !0
}) => {
  const a = et(), c = Is(t);
  return /* @__PURE__ */ d(
    ui,
    {
      className: s,
      targetName: t,
      target: Mh(e),
      supportedPowerModes: n,
      currentMode: r,
      currentPct: o,
      withPct: i,
      commandsEnabled: a?.commandsEnabled,
      command: { sending: c.sending, send: (u) => c.send(u, e) }
    }
  );
}, ks = "text/csv;charset=utf-8", Dh = (e, t) => t.map(
  (n) => Object.fromEntries(e.map((r) => [r.header, r.value(n) ?? null]))
), $n = (e) => so(
  io(li, di(e)),
  fi(e),
  ks
), Zh = (e, t) => {
  const n = URL.createObjectURL(t), r = document.createElement("a");
  r.href = n, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(n), 0);
}, Lh = /filename\*=UTF-8''([^;]+)/i, Fh = /filename="?([^";]+)"?/i, jh = (e) => {
  if (e === null) return;
  const t = Lh.exec(e)?.[1];
  if (t !== void 0)
    try {
      return decodeURIComponent(t.trim());
    } catch {
    }
  return Fh.exec(e)?.[1]?.trim();
}, Uh = async (e, t) => {
  const n = Vi.getState().token, r = new Headers();
  n && r.set("Authorization", `Bearer ${n}`);
  const o = await fetch(e, { headers: r });
  if (!o.ok)
    throw new Ne(o.status, `HTTP ${o.status}: ${o.statusText}`);
  const s = jh(o.headers.get("content-disposition")) ?? t;
  Zh(s, await o.blob());
}, Wh = () => {
  const { apiUrl: e } = q(), { notifyError: t } = Hr(), [n, r] = K(void 0);
  return { download: (s) => {
    const i = e(eh(s.id)), a = Kr(s);
    r(s.id), Uh(i, `${a}-logs.tgz`).catch((c) => {
      t(`Could not download the logs of ${a}`, Q(c, i));
    }).finally(() => r((c) => c === s.id ? void 0 : c));
  }, isDownloading: (s) => s === n };
}, xh = (e) => Vr.some((t) => t === e), Tr = "op-centre-lite-heatmap-metric", Hh = ({ layout: e }) => {
  const t = hi(e), n = Br(e), r = Wh(), { selected: o } = n, s = o?.miner;
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-detail-body", children: [
    /* @__PURE__ */ d(
      dn,
      {
        layout: e,
        actions: /* @__PURE__ */ v("div", { className: "op-centre-lite-heatmap__metric", children: [
          /* @__PURE__ */ d("span", { id: Tr, children: "Metric" }),
          /* @__PURE__ */ v(
            an,
            {
              value: t.metric,
              onValueChange: (i) => {
                xh(i) && t.onMetricChange(i);
              },
              children: [
                /* @__PURE__ */ d(cn, { "aria-labelledby": Tr, children: /* @__PURE__ */ d(un, {}) }),
                /* @__PURE__ */ d(ln, { children: Vr.map((i) => /* @__PURE__ */ d(Ve, { value: i, children: mi[i].label }, i)) })
              ]
            }
          )
        ] }),
        legend: /* @__PURE__ */ d(pi, { metric: t.metric, scale: t.scale }),
        faceOf: t.faceOf,
        isSelected: n.isSelected,
        onSelect: n.onSelect,
        onExport: () => $n(e),
        onPrint: () => window.print()
      }
    ),
    /* @__PURE__ */ d(
      fn,
      {
        title: e.container.name,
        subtitle: o === void 0 ? hn : pn(o),
        children: s === void 0 ? /* @__PURE__ */ d(We, { title: "Miner Metrics", children: /* @__PURE__ */ d(Yr, { children: "Select a socket to see its miner." }) }) : /* @__PURE__ */ v(yt, { children: [
          /* @__PURE__ */ d(We, { title: "Miner Controls", children: /* @__PURE__ */ v("div", { className: "op-centre-lite-side-panel__controls", children: [
            /* @__PURE__ */ d(
              Ts,
              {
                className: "op-centre-lite-side-panel__power",
                target: { minerIds: [s.id] },
                targetName: Kr(s),
                supportedPowerModes: s.supportedPowerModes,
                currentMode: s.powerMode,
                currentPct: s.powerPct,
                withPct: !1
              }
            ),
            /* @__PURE__ */ d(
              Wt,
              {
                variant: "secondary",
                className: "op-centre-lite-tool",
                loading: r.isDownloading(s.id),
                onClick: () => r.download(s),
                children: "Download Logs"
              }
            )
          ] }) }),
          /* @__PURE__ */ d(We, { title: "Miner Metrics", children: /* @__PURE__ */ d(Jr, { rows: _i(s, Date.now()) }) }),
          /* @__PURE__ */ d(We, { title: "Miner Info", children: /* @__PURE__ */ v("dl", { className: "op-centre-lite-side-panel__info", children: [
            /* @__PURE__ */ d("dt", { children: "Serial" }),
            /* @__PURE__ */ d("dd", { children: s.serial === "" ? ge : s.serial })
          ] }) })
        ] })
      }
    )
  ] });
}, kr = (e) => `${e === null ? ge : M(e, Z.CURRENT)} ${N.AMPERE}`, Kh = ({ miner: e, currentA: t }) => e === null ? t === null ? void 0 : { lines: [kr(t)] } : {
  lines: [
    `${M(se(e.powerW), Z.POWER_KW_SOCKET)} ${N.POWER_KW}`,
    kr(t)
  ]
}, Bh = ({ layout: e }) => {
  const t = Br(e), { selected: n } = t;
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-detail-body", children: [
    /* @__PURE__ */ d(
      dn,
      {
        layout: e,
        legend: /* @__PURE__ */ d(Gr, { stateCounts: e.stateCounts }),
        faceOf: Kh,
        isSelected: t.isSelected,
        onSelect: t.onSelect,
        onExport: () => $n(e),
        onPrint: () => window.print()
      }
    ),
    /* @__PURE__ */ d(
      fn,
      {
        title: e.container.name,
        subtitle: n === void 0 ? hn : pn(n),
        children: /* @__PURE__ */ d(We, { title: "Miner Metrics", children: n === void 0 ? /* @__PURE__ */ d(Yr, { children: "Select a socket to see its miner." }) : /* @__PURE__ */ d(Jr, { rows: gi(n.miner) }) })
      }
    )
  ] });
}, Vh = ({ miner: e }) => e === null ? void 0 : { lines: [e.powerPct === null ? ge : Si(e.powerPct)] }, Yh = ({ layout: e }) => {
  const t = et(), n = vi(e), [r] = n.miners, o = Is(wi(n.miners)), s = {
    sending: o.sending,
    send: (u, l) => o.send(
      u,
      l.kind === Ut.MINERS ? { minerIds: l.minerIds } : { containerId: e.container.id }
    )
  }, i = bi(n, {
    commandsEnabled: t?.commandsEnabled,
    // This site's contract, not the devkit's default: the design's control runs
    // to 200%, and a worker refuses a value its miners do not support.
    maxPct: cs,
    command: s
  }), a = n.miners.length === 1 ? yi(e, r?.id) : void 0, c = a !== void 0 ? pn(a) : n.miners.length > 1 ? pt(n.miners.length, "socket") : hn;
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-detail-body", children: [
    /* @__PURE__ */ d(
      dn,
      {
        layout: e,
        actions: /* @__PURE__ */ v(yt, { children: [
          /* @__PURE__ */ d(
            Wt,
            {
              variant: "secondary",
              disabled: n.miners.length === n.selectableCount,
              onClick: n.onSelectAll,
              children: "Select All"
            }
          ),
          /* @__PURE__ */ d(
            Wt,
            {
              variant: "secondary",
              disabled: n.miners.length === 0,
              onClick: n.onClear,
              children: "Deselect All"
            }
          )
        ] }),
        legend: /* @__PURE__ */ d(Gr, { stateCounts: e.stateCounts }),
        faceOf: Vh,
        isSelected: (u) => n.ids.has(u.id),
        onSelect: n.onToggle,
        onExport: () => $n(e),
        onPrint: () => window.print()
      }
    ),
    /* @__PURE__ */ d(fn, { title: e.container.name, subtitle: c, children: /* @__PURE__ */ d(Ei, { selection: n, adjustment: i, layout: e }) })
  ] });
}, Jh = /^[a-z0-9]+(?:-[a-z0-9]+)*$/, tt = (e) => Jh.test(e) ? Oi(e) : e, Gh = ({ container: e, racks: t }) => {
  const n = t.map((r) => ({
    id: r.id,
    name: r.name,
    sockets: r.sockets.map(({ position: o, miner: s, currentA: i, enabled: a }) => ({
      position: o,
      state: Ti(s),
      power: Ii(a),
      currentA: i,
      miner: s
    }))
  }));
  return {
    container: {
      id: e.id,
      name: tt(e.name),
      model: e.model,
      minerCount: n.flatMap((r) => r.sockets).filter((r) => r.miner !== null).length,
      hashratePhs: he(e.hashrateThs),
      powerKw: se(e.powerW),
      efficiencyWPerThs: pe(e.powerW, e.hashrateThs)
    },
    racks: n,
    // The legend counts sockets per state; the devkit derives it rather than
    // asking every consumer's converter to count the same thing twice.
    stateCounts: ki(n)
  };
}, Xh = 404, Rs = (e) => e instanceof Ne && e.status === Xh, Ps = "not-found", qh = (e, t, n) => e !== void 0 ? { status: b.READY, layout: e } : Rs(t) ? { status: Ps } : t != null ? { status: b.ERROR, message: Q(t, n) } : { status: b.LOADING }, Qh = 3e4, ep = 3, tp = (e) => {
  const { apiUrl: t } = q(), n = t(Qf(e)), r = Se({
    queryKey: Ie.live("layout", n),
    queryFn: () => ue(n, (s) => Wf.parse(s)),
    refetchInterval: Qh,
    retry: (s, i) => !Rs(i) && s < ep
  }), o = le(
    () => r.data === void 0 ? void 0 : Gh(r.data),
    [r.data]
  );
  return qh(o, r.error, n);
}, Ns = [
  { tab: Pe.LAYOUT, label: "Layout", view: (e) => /* @__PURE__ */ d(Bh, { layout: e }) },
  {
    tab: Pe.POWER_ADJUSTMENT,
    label: "Power Adjustment",
    view: (e) => /* @__PURE__ */ d(Yh, { layout: e })
  },
  { tab: Pe.CHARTS, label: "Charts", view: (e) => /* @__PURE__ */ d(Nh, { layout: e }) },
  {
    tab: Pe.HEATMAP,
    label: "Heatmap",
    view: (e) => /* @__PURE__ */ d(Hh, { layout: e })
  }
], np = (e) => Ns.find((t) => t.view !== void 0 && uo(e) && t.tab === e)?.tab ?? Pe.LAYOUT, rp = ({ container: e }) => (
  // `minerCount` is optional on the devkit's container: a layout can describe
  // racks it has no miner readings for. `toLayoutView` always counts them.
  `${e.model} · ${pt(e.minerCount ?? 0, "miner")}`
), op = () => {
  const { id: e = "", tab: t } = Hi(), n = mn(), r = tp(e), o = np(t), s = (a) => {
    uo(a) && n(jn.tab(e, a), { relative: "route", replace: !0 });
  }, i = /* @__PURE__ */ d(
    ro,
    {
      className: "op-centre-lite-detail__back",
      to: jn.siteOverview,
      relative: "route",
      children: "Site Overview"
    }
  );
  return r.status !== b.READY ? /* @__PURE__ */ v(De, { title: e, subtitle: i, className: "op-centre-lite-detail", children: [
    r.status === b.LOADING ? /* @__PURE__ */ d(Qe, { type: "circle" }) : null,
    r.status === Ps ? /* @__PURE__ */ d(G, { title: "Container not found", error: `This site has no container "${e}".` }) : null,
    r.status === b.ERROR ? /* @__PURE__ */ d(G, { title: "Could not load the container", error: r.message }) : null
  ] }) : /* @__PURE__ */ v(
    De,
    {
      title: r.layout.container.name,
      subtitle: i,
      actions: /* @__PURE__ */ d("span", { className: "op-centre-lite-detail__meta", children: rp(r.layout) }),
      className: "op-centre-lite-detail",
      demoNotice: "page",
      children: [
        /* @__PURE__ */ d(gs, {}),
        /* @__PURE__ */ d(
          Ri,
          {
            className: "op-centre-lite-tabs",
            activeTab: o,
            onTabChange: s,
            tabs: Ns.map(({ tab: a, label: c, view: u }) => ({
              id: a,
              label: c,
              disabled: u === void 0,
              content: u?.(r.layout) ?? null
            }))
          }
        )
      ]
    }
  );
}, sp = {
  "1m": "1 Min",
  "5m": "5 Min",
  "30m": "30 Min",
  "3h": "3 H",
  "1d": "1 D"
}, ip = {
  "1m": "1m",
  "5m": "5m",
  "30m": "30m",
  "3h": "3h",
  "1d": "1D"
}, zn = (e) => ip[e], ap = (e) => ({
  value: zn(e),
  label: sp[e]
}), cp = ws.map(ap), up = (e) => zn(e), lp = (e) => ws.find((t) => zn(t) === e), Rr = "HH:mm", Pr = (e, t) => ({
  options: cp,
  value: up(e),
  onChange: (n) => {
    const r = lp(n);
    r !== void 0 && t(r);
  }
}), dp = () => {
  const [e, t] = K(Sr), [n, r] = K(Sr), o = tn(Or("hashrate", e)), s = tn(Or("power", n));
  return /* @__PURE__ */ d(De, { title: "Dashboard", children: /* @__PURE__ */ v("div", { className: "op-centre-lite-dashboard", children: [
    /* @__PURE__ */ d(
      bt,
      {
        title: "Hash Rate",
        view: o,
        toggle: Pr(e, t),
        axisFormat: Rr
      }
    ),
    /* @__PURE__ */ d(
      bt,
      {
        title: "Power Consumption",
        view: s,
        toggle: Pr(n, r),
        axisFormat: Rr,
        beginAtZero: !0
      }
    )
  ] }) });
}, fp = (e, t) => {
  const [n, r] = K(e);
  return Et(() => {
    const o = setTimeout(() => r(e), t);
    return () => clearTimeout(o);
  }, [e, t]), n;
}, Nr = (e) => {
  const [t, n] = K({ key: e, page: 1 }), r = t.key === e ? t.page : 1, o = ao((s) => n({ key: e, page: s }), [e]);
  return [r, o];
}, R = { RACKS: "racks", MINERS: "miners" }, Cs = (e) => e === R.RACKS || e === R.MINERS, hp = {
  [R.RACKS]: "Search racks, containers",
  [R.MINERS]: "Search serials, IPs, positions"
}, nn = "tab", As = R.RACKS, pp = (e) => {
  const t = e.get(nn);
  return t !== null && Cs(t) ? t : As;
}, mp = (e, t) => {
  const n = new URLSearchParams(e);
  return t === As ? n.delete(nn) : n.set(nn, t), n;
}, _p = {
  searches: { [R.RACKS]: "", [R.MINERS]: "" },
  containerId: void 0
}, gp = (e, t) => ({
  ...e,
  searches: { ...e.searches, [t.tab]: t.filter.search },
  containerId: t.filter.containerId
}), Dt = (e, t) => ({
  search: e.searches[t],
  containerId: e.containerId
}), vp = (e) => e.map(({ id: t, name: n }) => ({ id: t, name: tt(n) })), wp = (e) => e.flatMap(
  (t) => t.racks.map((n) => ({
    id: n.id,
    name: n.name,
    containerId: t.id,
    containerName: tt(t.name),
    efficiencyWPerThs: pe(n.powerW, n.hashrateThs),
    hashratePhs: he(n.hashrateThs),
    powerKw: se(n.powerW)
  }))
), bp = (e, { search: t, containerId: n }) => {
  const r = t.trim().toLowerCase();
  return e.filter(
    (o) => (n === void 0 || o.containerId === n) && (r === "" || o.name.toLowerCase().includes(r) || o.containerName.toLowerCase().includes(r))
  );
}, $s = (e, t) => ({
  id: e.id,
  serial: e.serial,
  ip: e.ip,
  containerId: e.containerId,
  containerName: t.get(e.containerId) ?? e.containerId,
  position: e.position,
  status: e.status,
  efficiencyWPerThs: pe(e.powerW, e.hashrateThs),
  hashrateThs: e.hashrateThs,
  powerW: e.powerW
}), yp = (e, t, n) => e.slice((t - 1) * n, t * n), Ep = new Intl.Collator("en", { numeric: !0 }), Sp = (e, t) => Ep.compare(e, t), Op = (e, t) => e === t ? 0 : e < t ? -1 : 1, Ip = (e, t) => typeof e == "string" || typeof t == "string" ? Sp(String(e), String(t)) : Op(e, t), Mn = (e) => {
  const [t] = e;
  if (t !== void 0)
    return { columnId: t.id, direction: t.desc ? "desc" : "asc" };
}, Cr = (e) => {
  const t = Mn(e);
  return t === void 0 ? "" : `${t.columnId}:${t.direction}`;
}, Tp = (e, t, n) => {
  const r = n === "desc" ? -1 : 1, o = [], s = [];
  for (const i of e) {
    const a = t(i);
    a === void 0 ? s.push(i) : o.push({ row: i, value: a });
  }
  return o.sort((i, a) => r * Ip(i.value, a.value)), [...o.map((i) => i.row), ...s];
}, kp = {
  name: (e) => e.name,
  containerName: (e) => e.containerName,
  efficiencyWPerThs: (e) => e.efficiencyWPerThs,
  hashratePhs: (e) => e.hashratePhs,
  powerKw: (e) => e.powerKw
}, Rp = (e, t) => {
  const n = Mn(t);
  if (n === void 0) return e;
  const r = kp[n.columnId];
  return r === void 0 ? e : Tp(e, r, n.direction);
}, Pp = {
  serial: "serial",
  ip: "ip",
  containerName: "container",
  position: "position",
  status: "status",
  efficiencyWPerThs: "efficiency",
  hashrateThs: "hashrate",
  powerW: "power"
}, Np = (e) => {
  const t = Mn(e);
  if (t === void 0) return;
  const n = Pp[t.columnId];
  if (n !== void 0)
    return { sort: n, direction: t.direction };
}, zs = ({
  page: e,
  pageSize: t,
  total: n,
  onPageChange: r
}) => {
  if (n === 0) return null;
  const o = (e - 1) * t + 1, s = Math.min(e * t, n);
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-explorer__footer", children: [
    /* @__PURE__ */ v(fe, { variant: "secondary", size: "sm", className: "op-centre-lite-explorer__total", children: [
      "Showing ",
      M(o, 0),
      "-",
      M(s, 0),
      " of ",
      M(n, 0)
    ] }),
    /* @__PURE__ */ d(
      Pi,
      {
        current: e,
        pageSize: t,
        total: n,
        showSizeChanger: !1,
        onChange: (i) => r(i)
      }
    )
  ] });
}, Ar = "all", Cp = "", Ap = ({
  filter: e,
  containers: t,
  searchPlaceholder: n,
  onFilterChange: r,
  onExport: o
}) => /* @__PURE__ */ v("div", { className: "op-centre-lite-explorer__toolbar", children: [
  /* @__PURE__ */ d(
    Ni,
    {
      variant: "search",
      "aria-label": "Search",
      placeholder: n,
      value: e.search,
      onChange: (s) => r({ ...e, search: s.target.value }),
      wrapperClassName: "op-centre-lite-explorer__search"
    }
  ),
  /* @__PURE__ */ v(
    an,
    {
      value: e.containerId ?? Cp,
      onValueChange: (s) => r({ ...e, containerId: s === Ar ? void 0 : s }),
      children: [
        /* @__PURE__ */ d(cn, { "aria-label": "Container", className: "op-centre-lite-explorer__container", children: /* @__PURE__ */ d(un, { placeholder: "Container" }) }),
        /* @__PURE__ */ v(ln, { children: [
          /* @__PURE__ */ d(Ve, { value: Ar, children: "All containers" }),
          t.map((s) => /* @__PURE__ */ d(Ve, { value: s.id, children: s.name }, s.id))
        ] })
      ]
    }
  ),
  /* @__PURE__ */ d(Ci, { onExport: o })
] }), U = 1, $p = () => /* @__PURE__ */ d(
  "svg",
  {
    className: "op-centre-lite-explorer__chevron",
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true",
    children: /* @__PURE__ */ d("path", { d: "M6 3.5L10.5 8L6 12.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  }
), zp = () => 0, Mp = (e) => {
  const [t, n] = K(!1);
  return Ji(() => n(!0), []), t ? e : Dp;
}, Dp = [], Ms = ({
  columns: e,
  rows: t,
  sorting: n,
  onSortingChange: r,
  loading: o = !1,
  onRowClick: s
}) => {
  const i = le(
    () => [
      ...e.map((c) => ({ ...c, sortingFn: zp })),
      {
        id: "open",
        header: "",
        size: U,
        enableSorting: !1,
        cell: () => /* @__PURE__ */ d($p, {})
      }
    ],
    [e]
  ), a = Mp(t);
  return /* @__PURE__ */ d(
    Xr,
    {
      data: a,
      columns: i,
      getRowId: (c) => c.id,
      enablePagination: !1,
      sorting: n,
      onSortingChange: r,
      loading: o,
      onRowClick: s,
      tableClassName: "op-centre-lite-explorer__table"
    }
  );
}, Zp = [
  { accessorKey: "serial", header: "Serial", size: U },
  { accessorKey: "ip", header: "IP", size: U },
  { accessorKey: "containerName", header: "Container", size: U },
  { accessorKey: "position", header: "Position", size: U },
  {
    accessorKey: "status",
    header: "Status",
    size: U,
    cell: ({ row: e }) => qr[e.original.status]
  },
  {
    accessorKey: "efficiencyWPerThs",
    header: "Efficiency",
    size: U,
    // Passed rather than left to the default, which is W/TH on this devkit.
    cell: ({ row: e }) => Qr(e.original.efficiencyWPerThs, N.EFFICIENCY_W_PER_TH_S)
  },
  {
    accessorKey: "hashrateThs",
    header: "Hash rate",
    size: U,
    cell: ({ row: e }) => Ai(e.original.hashrateThs)
  },
  {
    accessorKey: "powerW",
    header: "Consumption",
    size: U,
    cell: ({ row: e }) => $i(e.original.powerW)
  }
], Lp = [
  { header: "Serial", value: (e) => e.serial },
  { header: "IP", value: (e) => e.ip },
  { header: "Container", value: (e) => e.containerName },
  { header: "Position", value: (e) => e.position },
  { header: "Status", value: (e) => qr[e.status] },
  {
    header: `Efficiency (${N.EFFICIENCY_W_PER_TH_S})`,
    value: (e) => Ce(e.efficiencyWPerThs, Z.EFFICIENCY)
  },
  {
    header: `Hash rate (${N.HASHRATE_TH_S})`,
    value: (e) => Ce(e.hashrateThs, Z.HASHRATE_TH)
  },
  {
    header: `Consumption (${N.POWER_W})`,
    value: (e) => Ce(e.powerW, Z.POWER_W)
  }
], Fp = ({
  rows: e,
  sorting: t,
  onSortingChange: n,
  loading: r,
  onRowClick: o
}) => /* @__PURE__ */ d(
  Ms,
  {
    columns: Zp,
    rows: e,
    sorting: t,
    onSortingChange: n,
    loading: r,
    onRowClick: o
  }
), $r = 4, Ds = (e, t, n, r) => {
  const o = e.search.trim();
  return {
    page: t,
    pageSize: n,
    ...o === "" ? {} : { search: o },
    ...e.containerId === void 0 ? {} : { containerId: e.containerId },
    ...r
  };
}, jp = (e) => {
  const t = new URLSearchParams();
  return e.page !== void 0 && t.set("page", String(e.page)), e.pageSize !== void 0 && t.set("pageSize", String(e.pageSize)), e.search !== void 0 && t.set("search", e.search), e.containerId !== void 0 && t.set("containerId", e.containerId), e.sort !== void 0 && t.set("sort", e.sort), e.direction !== void 0 && t.set("direction", e.direction), t;
}, Zs = (e, t) => `${e}?${jp(t).toString()}`, Ls = (e, t, n, r) => ue(
  Zs(e, Ds(t, n, Cn, r)),
  (o) => hs.parse(o)
), Fs = async (e, t, n, r) => {
  if (n.length === 0) return [];
  const o = await Promise.all(
    n.slice(0, $r).map((i) => Ls(e, t, i, r))
  ), s = await Fs(
    e,
    t,
    n.slice($r),
    r
  );
  return [...o.flatMap((i) => i.items), ...s];
}, Up = async (e, t, n) => {
  const r = await Ls(e, t, 1, n), o = Math.ceil(r.total / Cn), s = Array.from({ length: Math.max(o - 1, 0) }, (i, a) => a + 2);
  return [...r.items, ...await Fs(e, t, s, n)];
}, Wp = 3e4, xp = (e, t, n, r) => {
  const { apiUrl: o } = q(), s = Zs(o(ce.MINERS), Ds(e, t, n, r)), i = Se({
    queryKey: Ie.live("miners", s),
    queryFn: () => ue(s, (a) => hs.parse(a)),
    refetchInterval: Wp,
    placeholderData: (a) => a
  });
  return i.data !== void 0 ? {
    status: b.READY,
    miners: i.data.items,
    total: i.data.total,
    stale: i.isPlaceholderData
  } : i.isError ? { status: b.ERROR, message: Q(i.error, s) } : { status: b.LOADING };
}, Hp = ({
  filter: e,
  containerNames: t,
  page: n,
  pageSize: r,
  sorting: o,
  sort: s,
  onSortingChange: i,
  onPageChange: a,
  onRowClick: c
}) => {
  const u = xp(e, n, r, s), l = u.status === b.READY ? u.miners : void 0, h = le(
    () => (l ?? []).map((m) => $s(m, t)),
    [l, t]
  );
  return u.status === b.LOADING ? /* @__PURE__ */ d(Qe, { type: "circle" }) : u.status === b.ERROR ? /* @__PURE__ */ d(G, { title: "Could not load the miners", error: u.message }) : /* @__PURE__ */ v(yt, { children: [
    /* @__PURE__ */ d(
      Fp,
      {
        rows: h,
        sorting: o,
        onSortingChange: i,
        loading: u.stale,
        onRowClick: c
      }
    ),
    /* @__PURE__ */ d(
      zs,
      {
        page: n,
        pageSize: r,
        total: u.total,
        onPageChange: a
      }
    )
  ] });
}, Kp = [
  { accessorKey: "name", header: "Rack", size: U },
  { accessorKey: "containerName", header: "Container", size: U },
  {
    accessorKey: "efficiencyWPerThs",
    header: "Efficiency",
    size: U,
    // Passed rather than left to the default, which is W/TH on this devkit.
    cell: ({ row: e }) => Qr(e.original.efficiencyWPerThs, N.EFFICIENCY_W_PER_TH_S)
  },
  {
    accessorKey: "hashratePhs",
    header: "Hash rate",
    size: U,
    cell: ({ row: e }) => eo(e.original.hashratePhs)
  },
  {
    accessorKey: "powerKw",
    header: "Consumption",
    size: U,
    cell: ({ row: e }) => to(e.original.powerKw)
  }
], Bp = [
  { header: "Rack", value: (e) => e.name },
  { header: "Container", value: (e) => e.containerName },
  {
    header: `Efficiency (${N.EFFICIENCY_W_PER_TH_S})`,
    value: (e) => Ce(e.efficiencyWPerThs, Z.EFFICIENCY)
  },
  {
    header: `Hash rate (${N.HASHRATE_PH_S})`,
    value: (e) => Ce(e.hashratePhs, Z.HASHRATE_PH)
  },
  {
    header: `Consumption (${N.POWER_KW})`,
    value: (e) => Ce(e.powerKw, Z.POWER_KW)
  }
], Vp = ({ rows: e, sorting: t, onSortingChange: n, onRowClick: r }) => /* @__PURE__ */ d(
  Ms,
  {
    columns: Kp,
    rows: e,
    sorting: t,
    onSortingChange: n,
    onRowClick: r
  }
), Yp = 3e4, Dn = () => {
  const { apiUrl: e } = q(), t = e(ce.CONTAINERS);
  return { query: Se({
    queryKey: Ie.live("containers", t),
    queryFn: () => ue(t, (r) => Mf.parse(r)),
    refetchInterval: Yp
  }), url: t };
}, Jp = () => {
  const { query: e, url: t } = Dn(), n = le(() => {
    if (e.data === void 0) return;
    const { containers: r } = e.data;
    return {
      racks: wp(r),
      containers: vp(r),
      containerNames: new Map(r.map((o) => [o.id, tt(o.name)]))
    };
  }, [e.data]);
  return n !== void 0 ? { status: b.READY, ...n } : e.isError ? { status: b.ERROR, message: Q(e.error, t) } : { status: b.LOADING };
}, zr = (e, t, n, r) => {
  e === "json" ? Yi(Dh(n, r), `${t}.json`) : so(io(n, r), `${t}.csv`, ks);
}, Gp = ({
  tab: e,
  racks: t,
  minersFilter: n,
  minersSort: r,
  containerNames: o
}) => {
  const { apiUrl: s } = q(), [i, a] = K(void 0);
  return { exportRows: async (u) => {
    a(void 0);
    try {
      if (e === R.RACKS) {
        zr(u, "racks", Bp, t);
        return;
      }
      const h = (await Up(s(ce.MINERS), n, r)).map((m) => $s(m, o));
      zr(u, "miners", Lp, h);
    } catch {
      a(`Could not export the ${e === R.RACKS ? "racks" : "miners"}. Try again.`);
    }
  }, error: i };
}, Xp = () => {
  const [e, t] = Ki(), n = (r) => {
    Cs(r) && t((o) => mp(o, r), { replace: !0 });
  };
  return [pp(e), n];
}, Zt = 10, qp = 300, Mr = ({ search: e, containerId: t }) => JSON.stringify([e, t ?? null]), Qp = {
  [R.RACKS]: [],
  [R.MINERS]: []
}, em = ({ racks: e, containers: t, containerNames: n }) => {
  const r = mn(), [o, s] = Xp(), [i, a] = Gi(gp, _p), [c, u] = K(Qp), l = Dt(i, o), h = Dt(i, R.RACKS), p = { search: fp(Dt(i, R.MINERS).search, qp), containerId: i.containerId }, _ = Np(c[R.MINERS]), [w, y] = Nr(
    `${Mr(h)}|${Cr(c[R.RACKS])}`
  ), [k, B] = Nr(
    `${Mr(p)}|${Cr(c[R.MINERS])}`
  ), ee = Rp(bp(e, h), c[R.RACKS]), te = Gp({ tab: o, racks: ee, minersFilter: p, minersSort: _, containerNames: n }), z = (ne) => {
    a({ tab: o, filter: ne });
  }, I = (ne) => (nt) => {
    u((Fe) => ({ ...Fe, [ne]: nt }));
  }, x = ({ containerId: ne }) => {
    r(co(ne), { relative: "path" });
  };
  return /* @__PURE__ */ v(zi, { variant: "underline", value: o, onValueChange: s, children: [
    /* @__PURE__ */ v(Mi, { className: "op-centre-lite-tabs", children: [
      /* @__PURE__ */ d(Ln, { value: R.RACKS, children: "Racks" }),
      /* @__PURE__ */ d(Ln, { value: R.MINERS, children: "Miners" })
    ] }),
    /* @__PURE__ */ v("div", { className: "op-centre-lite-explorer", children: [
      /* @__PURE__ */ d(
        Ap,
        {
          filter: l,
          containers: t,
          searchPlaceholder: hp[o],
          onFilterChange: z,
          onExport: te.exportRows
        }
      ),
      te.error === void 0 ? null : /* @__PURE__ */ d(G, { title: "Export failed", error: te.error }),
      /* @__PURE__ */ v(Fn, { value: R.RACKS, children: [
        /* @__PURE__ */ d(
          Vp,
          {
            rows: yp(ee, w, Zt),
            sorting: c[R.RACKS],
            onSortingChange: I(R.RACKS),
            onRowClick: x
          }
        ),
        /* @__PURE__ */ d(
          zs,
          {
            page: w,
            pageSize: Zt,
            total: ee.length,
            onPageChange: y
          }
        )
      ] }),
      /* @__PURE__ */ d(Fn, { value: R.MINERS, children: /* @__PURE__ */ d(
        Hp,
        {
          filter: p,
          containerNames: n,
          page: k,
          pageSize: Zt,
          sorting: c[R.MINERS],
          sort: _,
          onSortingChange: I(R.MINERS),
          onPageChange: B,
          onRowClick: x
        }
      ) })
    ] })
  ] });
}, tm = () => {
  const e = Jp();
  return /* @__PURE__ */ v(De, { title: "Explorer", children: [
    e.status === b.LOADING ? /* @__PURE__ */ d(Qe, { type: "circle" }) : null,
    e.status === b.ERROR ? /* @__PURE__ */ d(G, { title: "Could not load the containers", error: e.message }) : null,
    e.status === b.READY ? /* @__PURE__ */ d(
      em,
      {
        racks: e.racks,
        containers: e.containers,
        containerNames: e.containerNames
      }
    ) : null
  ] });
}, Dr = 6, js = "site-total", ie = {
  /** The layout names a `siteMeterDeviceId`: one meter reads the whole site. */
  SITE_METER: "site-meter",
  /** No site meter, so the total is the container meters' own sum. */
  CONTAINER_METERS: "container-meters",
  /** The layout maps no meter at all: nothing measures the site. */
  NONE: "none"
}, nm = "unmetered", rn = (e, t) => t > 0 ? e / t * 100 : 0, rm = (e) => e.containerName === void 0 ? e.name : `${e.name} · ${e.containerName}`, on = (e) => e.kind === ie.SITE_METER ? e.reporting : e.kind !== ie.NONE, om = (e, t, n, r) => [
  {
    id: js,
    // Without a site meter the total is the container meters' own sum, so the
    // row must not claim a meter measured it.
    source: r.kind === ie.SITE_METER ? "Site meter (total)" : "Site total",
    // A silent site meter's 0 W is not a reading: the row leaves both columns
    // empty, as the tiles above it do, rather than reporting 0 kW at 0%. Its
    // slices still add up, since their shares are of the meters' own sum.
    powerKw: on(r) ? se(t) : void 0,
    sharePct: on(r) ? rn(t, n) : void 0,
    series: "total"
  },
  ...e.map((o) => ({
    id: o.id,
    source: rm(o),
    powerKw: o.powerKw,
    sharePct: o.sharePct,
    series: String(o.colorIndex ?? "rest")
  }))
], sm = (e) => e.siteMeter !== null ? {
  kind: ie.SITE_METER,
  meterId: e.siteMeter.id,
  reporting: e.siteMeter.online
} : e.meters.length > 0 ? { kind: ie.CONTAINER_METERS } : { kind: ie.NONE }, Us = (e) => {
  const t = sm(e), n = on(t);
  return {
    siteEfficiencyWPerThs: n ? pe(e.siteMeterPowerW, e.hashrateThs) : void 0,
    minersEfficiencyWPerThs: pe(e.minersPowerW, e.hashrateThs),
    totalPowerMw: n ? jt(e.siteMeterPowerW) : void 0,
    minersPowerMw: jt(e.minersPowerW),
    metering: t
  };
}, Ws = (e) => e.metering.kind === ie.NONE ? { consumptionMw: e.minersPowerMw, efficiencyWPerThs: e.minersEfficiencyWPerThs } : { consumptionMw: e.totalPowerMw, efficiencyWPerThs: e.siteEfficiencyWPerThs }, im = (e, t) => {
  const n = Us(e), { metering: r } = n, o = e.siteMeterPowerW, s = e.meters.reduce((l, h) => l + h.powerW, 0), i = o - s, a = Math.max(o, s), c = (l) => t.get(l) ?? l, u = e.meters.map((l, h) => ({
    id: l.id,
    name: l.name,
    containerName: c(l.containerId),
    powerKw: se(l.powerW),
    sharePct: rn(l.powerW, a),
    colorIndex: h % Dr
  }));
  return i > 0 && u.push({
    id: nm,
    name: "Not metered",
    containerName: void 0,
    powerKw: se(i),
    sharePct: rn(i, a),
    colorIndex: void 0
  }), {
    ...n,
    meters: e.meters.map((l, h) => ({
      id: l.id,
      name: l.name,
      containerName: c(l.containerId),
      colorIndex: h % Dr,
      efficiencyWPerThs: pe(l.powerW, l.hashrateThs),
      powerKw: se(l.powerW),
      hashratePhs: he(l.hashrateThs),
      miners: l.miners
    })),
    breakdown: u,
    breakdownRows: om(u, o, a, r)
  };
}, xs = Z.BREAKDOWN, sn = (e) => `${M(e, xs)}%`, Zr = (e, t) => e === void 0 ? ge : t(e), Hs = { size: 1, enableSorting: !1 }, Lr = { ...Hs, meta: { align: "right" } }, am = [
  {
    accessorKey: "source",
    header: "Source",
    ...Hs,
    cell: ({ row: e }) => /* @__PURE__ */ v(
      "span",
      {
        className: "op-centre-lite-breakdown__source",
        "data-total": e.original.id === js,
        children: [
          /* @__PURE__ */ d(
            "span",
            {
              className: "op-centre-lite-series-swatch",
              "data-series": e.original.series,
              "aria-hidden": "true"
            }
          ),
          e.original.source
        ]
      }
    )
  },
  {
    accessorKey: "powerKw",
    header: "Consumption (kW)",
    ...Lr,
    cell: ({ row: e }) => Zr(e.original.powerKw, (t) => M(t, xs))
  },
  {
    accessorKey: "sharePct",
    header: "% of total",
    ...Lr,
    cell: ({ row: e }) => Zr(e.original.sharePct, sn)
  }
], cm = ({ slices: e, rows: t }) => /* @__PURE__ */ v("div", { className: "op-centre-lite-breakdown", children: [
  /* @__PURE__ */ d(
    "div",
    {
      className: "op-centre-lite-breakdown__bar",
      role: "img",
      "aria-label": "Share of consumption per meter",
      children: e.map((n) => /* @__PURE__ */ d(
        "span",
        {
          className: "op-centre-lite-breakdown__segment",
          "data-series": n.colorIndex ?? "rest",
          style: { flexGrow: n.sharePct },
          title: `${n.name}: ${sn(n.sharePct)}`,
          children: /* @__PURE__ */ v("span", { className: "op-centre-lite-breakdown__segment-label", "aria-hidden": "true", children: [
            /* @__PURE__ */ d("span", { children: n.name }),
            /* @__PURE__ */ d("span", { children: sn(n.sharePct) })
          ] })
        },
        n.id
      ))
    }
  ),
  /* @__PURE__ */ d(
    Xr,
    {
      data: t,
      columns: am,
      getRowId: (n) => n.id,
      enablePagination: !1,
      tableClassName: "op-centre-lite-breakdown__table"
    }
  )
] }), Ks = ({ value: e, unit: t, className: n }) => /* @__PURE__ */ v("span", { className: ["op-centre-lite-value-with-unit", n].filter(Boolean).join(" "), children: [
  /* @__PURE__ */ d("span", { className: "op-centre-lite-value-with-unit__value", children: e }),
  /* @__PURE__ */ d("span", { className: "op-centre-lite-value-with-unit__unit", children: t })
] }), Lt = ({ label: e, value: t }) => /* @__PURE__ */ v("div", { className: "op-centre-lite-meter-card__metric", children: [
  /* @__PURE__ */ d("span", { className: "op-centre-lite-meter-card__metric-label", children: e }),
  /* @__PURE__ */ d("span", { className: "op-centre-lite-meter-card__metric-value", children: t })
] }), um = ({ meter: e }) => /* @__PURE__ */ v(Re, { className: "op-centre-lite-meter-card", children: [
  /* @__PURE__ */ v(Re.Header, { className: "op-centre-lite-meter-card__header", children: [
    /* @__PURE__ */ v("span", { className: "op-centre-lite-meter-card__name", children: [
      /* @__PURE__ */ d(
        "span",
        {
          className: "op-centre-lite-series-swatch",
          "data-series": e.colorIndex,
          "aria-hidden": "true"
        }
      ),
      /* @__PURE__ */ d(fe, { size: "sm", weight: "medium", children: e.name })
    ] }),
    /* @__PURE__ */ d(fe, { variant: "secondary", size: "xs", children: e.containerName })
  ] }),
  /* @__PURE__ */ v(Re.Body, { className: "op-centre-lite-meter-card__efficiency", children: [
    /* @__PURE__ */ d(fe, { variant: "secondary", size: "xs", children: "Efficiency" }),
    /* @__PURE__ */ d(
      Ks,
      {
        value: e.efficiencyWPerThs === void 0 ? ge : M(e.efficiencyWPerThs, Z.EFFICIENCY),
        unit: N.EFFICIENCY_W_PER_TH_S,
        className: "op-centre-lite-meter-card__efficiency-value"
      }
    )
  ] }),
  /* @__PURE__ */ v(Re.Body, { className: "op-centre-lite-meter-card__metrics", children: [
    /* @__PURE__ */ d(Lt, { label: "Power", value: to(e.powerKw) }),
    /* @__PURE__ */ d(Lt, { label: "Hash rate", value: eo(e.hashratePhs) }),
    /* @__PURE__ */ d(Lt, { label: "Miners", value: M(e.miners, 0) })
  ] })
] }), lm = 3e4, Bs = () => {
  const { apiUrl: e } = q(), t = e(ce.POWER_METERS);
  return { query: Se({
    queryKey: Ie.live("power-meters", t),
    queryFn: () => ue(t, (r) => Uf.parse(r)),
    refetchInterval: lm
  }), url: t };
}, dm = () => {
  const { query: e, url: t } = Bs(), n = Dn().query.data, r = le(() => {
    if (e.data === void 0) return;
    const o = new Map(n?.containers.map(({ id: s, name: i }) => [s, i]));
    return im(e.data, o);
  }, [e.data, n]);
  return r !== void 0 ? { status: b.READY, view: r } : e.isError ? { status: b.ERROR, message: Q(e.error, t) } : { status: b.LOADING };
}, Fr = (e) => e === void 0 ? ge : M(e, Z.EFFICIENCY), jr = (e) => e === void 0 ? ge : M(e, Z.POWER_MW), fm = (e) => e.kind === ie.NONE ? "No power meter is mapped for this site. The site's own meter comes from siteMeterDeviceId in the layout config, and a container's from its meterDeviceId." : e.kind === ie.SITE_METER && !e.reporting ? `The site meter ${e.meterId} reported no reading, and no container has a meter of its own (meterDeviceId in the layout config).` : "No container power meters. The site meter measures the whole site; a container's own meter comes from its meterDeviceId in the layout config.", dt = ({ label: e, value: t, unit: n }) => /* @__PURE__ */ d(Re, { className: "op-centre-lite-kpi-tile", children: /* @__PURE__ */ v(Re.Body, { children: [
  /* @__PURE__ */ d(fe, { variant: "secondary", className: "op-centre-lite-kpi-tile__label", children: e }),
  /* @__PURE__ */ d(Ks, { value: t, unit: n, className: "op-centre-lite-kpi-tile__value" })
] }) }), hm = ({ view: e }) => /* @__PURE__ */ v("div", { className: "op-centre-lite-site-efficiency", children: [
  /* @__PURE__ */ v("div", { className: "op-centre-lite-site-efficiency__kpis", children: [
    /* @__PURE__ */ d(
      dt,
      {
        label: "Site efficiency",
        value: Fr(e.siteEfficiencyWPerThs),
        unit: N.EFFICIENCY_W_PER_TH_S
      }
    ),
    /* @__PURE__ */ d(
      dt,
      {
        label: "Miners efficiency",
        value: Fr(e.minersEfficiencyWPerThs),
        unit: N.EFFICIENCY_W_PER_TH_S
      }
    ),
    /* @__PURE__ */ d(
      dt,
      {
        label: "Site consumption",
        value: jr(e.totalPowerMw),
        unit: N.POWER_MW
      }
    ),
    /* @__PURE__ */ d(
      dt,
      {
        label: "Miners consumption",
        value: jr(e.minersPowerMw),
        unit: N.POWER_MW
      }
    )
  ] }),
  e.meters.length === 0 ? /* @__PURE__ */ d(Di, { description: fm(e.metering), image: "simple" }) : /* @__PURE__ */ v(yt, { children: [
    /* @__PURE__ */ v("section", { className: "op-centre-lite-site-efficiency__section", children: [
      /* @__PURE__ */ d(fe, { variant: "heading3", className: "op-centre-lite-site-efficiency__heading", children: "Efficiency per power meter" }),
      /* @__PURE__ */ d("div", { className: "op-centre-lite-site-efficiency__meters", children: e.meters.map((t) => /* @__PURE__ */ d(um, { meter: t }, t.id)) })
    ] }),
    /* @__PURE__ */ v("section", { className: "op-centre-lite-site-efficiency__section", children: [
      /* @__PURE__ */ d(fe, { variant: "heading3", className: "op-centre-lite-site-efficiency__heading", children: "Consumption breakdown" }),
      /* @__PURE__ */ d(cm, { slices: e.breakdown, rows: e.breakdownRows })
    ] })
  ] })
] }), pm = () => {
  const e = dm();
  return /* @__PURE__ */ v(De, { title: "Site Efficiency", children: [
    e.status === b.LOADING ? /* @__PURE__ */ d(Qe, { type: "circle" }) : null,
    e.status === b.ERROR ? /* @__PURE__ */ d(G, { title: "Could not load the power meters", error: e.message }) : null,
    e.status === b.READY ? /* @__PURE__ */ d(hm, { view: e.view }) : null
  ] });
}, mm = ({ card: e }) => {
  const t = mn(), n = co(e.id);
  return /* @__PURE__ */ d(
    Zi,
    {
      card: e,
      href: n,
      titleAs: ({ className: r, children: o }) => /* @__PURE__ */ d(ro, { className: r, to: n, relative: "path", children: o }),
      onOpen: () => {
        t(n, { relative: "path" });
      },
      controls: /* @__PURE__ */ d(
        Ts,
        {
          target: { containerId: e.id },
          targetName: e.name,
          supportedPowerModes: e.power.supportedModes,
          currentMode: e.power.mode,
          currentPct: e.power.pct
        }
      )
    }
  );
}, _m = (e) => ({
  id: e.id,
  name: e.name,
  efficiencyWPerThs: pe(e.powerW, e.hashrateThs),
  powerKw: se(e.powerW),
  hashratePhs: he(e.hashrateThs)
}), gm = ({
  empty: e,
  ...t
}) => ({
  ...t,
  disconnected: e
}), vm = (e) => ({
  id: e.id,
  name: tt(e.name),
  model: e.model,
  powerKw: se(e.powerW),
  efficiencyWPerThs: pe(e.powerW, e.hashrateThs),
  hashratePhs: he(e.hashrateThs),
  racks: e.racks.map(_m),
  statusCounts: gm(e.minerStatus),
  power: {
    supportedModes: e.supportedPowerModes,
    mode: e.powerMode,
    pct: e.powerPct
  }
}), wm = ({ empty: e, ...t }) => Object.values(t).reduce((n, r) => n + r, 0), bm = () => {
  const { query: e, url: t } = Dn(), n = le(() => {
    if (e.data === void 0) return;
    const { containers: r } = e.data;
    return {
      cards: r.map(vm),
      minerCount: r.reduce((o, s) => o + wm(s.minerStatus), 0)
    };
  }, [e.data]);
  return n !== void 0 ? { status: b.READY, ...n } : e.isError ? { status: b.ERROR, message: Q(e.error, t) } : { status: b.LOADING };
}, ym = (e) => {
  if (e.status === b.READY)
    return `${pt(e.cards.length, "container")} · ${pt(e.minerCount, "miner")}`;
}, Em = () => {
  const e = bm();
  return /* @__PURE__ */ v(De, { title: "Site Overview", subtitle: ym(e), children: [
    e.status === b.LOADING ? /* @__PURE__ */ d(Qe, { type: "circle" }) : null,
    e.status === b.ERROR ? /* @__PURE__ */ d(G, { title: "Could not load the containers", error: e.message }) : null,
    e.status === b.READY ? /* @__PURE__ */ d("div", { className: "op-centre-lite-site-overview", children: e.cards.map((t) => /* @__PURE__ */ d(mm, { card: t }, t.id)) }) : null
  ] });
};
let Ur = !1;
const Sm = () => {
  const e = et();
  Et(() => {
    if (Ur || e === void 0) return;
    Ur = !0, (console.table ?? console.log).call(console, e.app);
  }, [e]);
}, Om = ({
  summary: e,
  power: t
}) => {
  if (e.status === b.ERROR)
    return /* @__PURE__ */ d(G, { title: "Could not load the site summary", error: e.message });
  const n = e.status === b.READY ? e.stats : void 0, r = t.status === b.READY ? Ws(t.totals) : void 0;
  return /* @__PURE__ */ v(Li, { children: [
    /* @__PURE__ */ d(
      Fi,
      {
        total: n?.miners.total,
        appTotal: n?.miners.total,
        online: n?.miners.online,
        error: n?.miners.error,
        offline: n?.miners.offline
      }
    ),
    /* @__PURE__ */ d(ji, { appPhs: n?.hashratePhs }),
    /* @__PURE__ */ d(Ui, { valueMw: r?.consumptionMw }),
    /* @__PURE__ */ d(Wi, { valueWthS: r?.efficiencyWPerThs })
  ] });
}, Vs = () => {
  const { query: e, url: t } = Bs(), n = le(
    () => e.data === void 0 ? void 0 : Us(e.data),
    [e.data]
  );
  return n !== void 0 ? { status: b.READY, totals: n } : e.isError ? { status: b.ERROR, message: Q(e.error, t) } : { status: b.LOADING };
}, Im = (e) => ({
  miners: e.miners,
  hashratePhs: he(e.hashrateThs)
}), Tm = 3e4, Ys = () => {
  const { apiUrl: e } = q(), t = e(ce.SITE_SUMMARY), n = Se({
    queryKey: Ie.live("site-summary", t),
    queryFn: () => ue(t, (r) => $f.parse(r)),
    refetchInterval: Tm
  });
  return n.data !== void 0 ? { status: b.READY, stats: Im(n.data) } : n.isError ? { status: b.ERROR, message: Q(n.error, t) } : { status: b.LOADING };
}, km = () => (Sm(), /* @__PURE__ */ d(Om, { summary: Ys(), power: Vs() })), Wr = (e, t) => e === void 0 ? ge : M(e, t), Rm = () => {
  const e = Ys(), t = Vs();
  if (e.status === b.LOADING) return /* @__PURE__ */ d(xr, {});
  if (e.status === b.ERROR)
    return /* @__PURE__ */ d(G, { title: "Could not load the site summary", error: e.message });
  const { miners: n, hashratePhs: r } = e.stats, o = t.status === b.READY ? Ws(t.totals) : void 0;
  return /* @__PURE__ */ v("div", { className: "op-centre-lite-home-panel", children: [
    /* @__PURE__ */ d(ot, { name: "Miners online", value: `${n.online} / ${n.total}` }),
    /* @__PURE__ */ d(
      ot,
      {
        name: "Hashrate",
        value: M(r, Z.HASHRATE_PH),
        unit: N.HASHRATE_PH_S
      }
    ),
    /* @__PURE__ */ d(
      ot,
      {
        name: "Consumption",
        value: Wr(o?.consumptionMw, Z.POWER_MW),
        unit: N.POWER_MW
      }
    ),
    /* @__PURE__ */ d(
      ot,
      {
        name: "Efficiency",
        value: Wr(o?.efficiencyWPerThs, Z.EFFICIENCY),
        unit: N.EFFICIENCY_W_PER_TH_S
      }
    )
  ] });
}, Pm = {
  // Must equal `id` in mdk-app.yaml: the dashboard refuses a mismatch.
  id: "io.tether.opcentrelite",
  displayName: "Operation Center Lite",
  routes: [
    { path: re.DASHBOARD, label: "Dashboard", component: dp },
    { path: re.SITE_OVERVIEW, label: "Site Overview", component: Em },
    { path: re.SITE_EFFICIENCY, label: "Site Efficiency", component: pm },
    { path: re.EXPLORER, label: "Explorer", component: tm },
    { path: re.CONTAINER_DETAIL, hidden: !0, component: op }
  ],
  // The sidebar row that stands for this app. Without one a dashboard has only
  // its own generic fallback to draw.
  icon: xi,
  // The site totals belong in the dashboard header, beside the shell's own
  // brand and actions — not repeated at the top of every page.
  header: km,
  panels: [
    {
      id: "site-summary",
      slot: Qs.HOME,
      title: "Operation Center Lite",
      component: Rm
    }
  ]
}, Dm = ei(Pm);
export {
  Dm as default
};
