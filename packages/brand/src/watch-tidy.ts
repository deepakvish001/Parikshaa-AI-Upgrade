/**
 * What of a page's own watching may leave it (watch.ts sends it, by our server, to Sentry). Sentry's SDK takes a page as
 * it finds it: an address with a username in it, an error's message with an answer in it, a button's label. Here each
 * thing it is about to send is cut down to what is ours: kinds, times, places in our files, screens' names. Pure
 * functions, so that a test can hold every one of them to it.
 */
import { areaOf, browserOf, KNOWN } from "./fault-report.ts";

type Bag = Record<string, unknown>;
const isBag = (value: unknown): value is Bag => typeof value === "object" && value !== null && !Array.isArray(value);
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** A place in our own files, by its address. */
const OURS = /^https?:\/\/[^/]+\/(?:console\/)?assets\/[\w.-]+\.js$/;

/** A fault: its kind, our places, the screen, the browser. Null for one with no place in our files: an extension's, not ours. */
export function tidyFault<E extends object>(event: E, page: { readonly app: string; readonly path: string; readonly agent: string; readonly origin: string }): E | null {
  const was = event as Bag;
  const values = list(isBag(was["exception"]) ? was["exception"]["values"] : undefined).filter(isBag);
  const kept = values.map((one) => {
    const frames = list(isBag(one["stacktrace"]) ? one["stacktrace"]["frames"] : undefined)
      .filter(isBag)
      .filter((frame) => typeof frame["filename"] === "string" && OURS.test(frame["filename"]) && frame["filename"].startsWith(`${page.origin}/`))
      .map(({ filename, function: fn, lineno, colno }) => ({ filename, ...(typeof fn === "string" && /^[\w$.<>? ]{1,80}$/.test(fn) ? { function: fn } : {}), lineno, colno, in_app: true }));
    const said = typeof one["value"] === "string" && KNOWN.test(one["value"]) ? one["value"] : "";
    const type = typeof one["type"] === "string" && /^[A-Za-z]{1,40}$/.test(one["type"]) ? one["type"] : "Error";
    return { type, value: said, stacktrace: { frames } };
  });
  if (kept.length === 0 || kept.every((one) => one.stacktrace.frames.length === 0)) return null;
  const { event_id, timestamp, platform, level, environment, release, sdk, contexts, debug_meta, type } = was;
  const trace = isBag(contexts) ? contexts["trace"] : undefined;
  const replay = isBag(contexts) ? contexts["replay"] : undefined;
  const linked = isBag(was["tags"]) ? was["tags"]["replayId"] : undefined;
  return {
    event_id, timestamp, platform, level, environment, release, sdk, debug_meta, type,
    contexts: { ...(trace === undefined ? {} : { trace }), ...(replay === undefined ? {} : { replay }) },
    exception: { values: kept },
    tags: { app: page.app, area: areaOf(page.path), browser: browserOf(page.agent), ...(linked === undefined ? {} : { replayId: linked }) },
  } as unknown as E;
}

/** What a span may say of itself: which kind, how it went, how long the parts of a page took. */
const KEPT = /^(?:sentry\.(?:op|origin|source|sample_rate|kind|exclusive_time|segment\.(?:name\.source|id)|sdk\.(?:name|version)|release|environment|idle_span_finish_reason)|http\.(?:request\.method|response\.status_code)|browser\.(?:web_vital\.[a-z]+\.(?:value|rating|delta|navigation_type)|performance\.[a-z_.]+)|network\.(?:connection\.(?:effective_type|rtt)|protocol\.(?:name|version)))$/;

/** `/api/practice/demo/problems/two-sum` → `/api/practice/problems`; another site → its host; the parts after a screen's name never. */
export function callOf(address: string, origin: string): string {
  if (!URL.canParse(address, origin)) return "elsewhere";
  const url = new URL(address, origin);
  if (url.origin !== origin) return url.host;
  return url.pathname.startsWith("/api/") ? `/api/${areaOf(url.pathname.slice(4))}` : `/${areaOf(url.pathname)}`;
}

interface SpanPart {
  name: string;
  attributes: Bag;
}

export function tidySpan<S extends SpanPart>(span: S, page: { readonly app: string; readonly path: string; readonly origin: string }): S {
  const was = span.attributes;
  const attributes = Object.fromEntries(Object.entries(was).filter(([key, value]) => KEPT.test(key) && (typeof value !== "string" || /^[\w./:+ -]{0,80}$/.test(value))));
  const op = String(was["sentry.op"] ?? "");
  // The screen the span was of, where it says; the one on show else.
  const full = was["url.full"] ?? was["http.url"] ?? was["url"];
  const at = typeof full === "string" ? full : `${page.origin}${page.path}`;
  let name: string;
  if (op.startsWith("http") || op.startsWith("resource")) name = `${String(was["http.request.method"] ?? was["http.method"] ?? "GET").slice(0, 10)} ${callOf(at, page.origin)}`;
  else if (op === "pageload" || op === "navigation") name = callOf(typeof full === "string" ? full : page.path, page.origin);
  // A tap's or a paint's own name is the element's, label and all.
  else name = op === "" ? "span" : op;
  attributes["app"] = page.app;
  attributes["area"] = areaOf(page.path);
  return { ...span, name, attributes };
}

/** An element's attributes a recording keeps: how it looks and what it is. Not where it leads, what it is called or holds. */
const LOOKS = /^(?:class|style|type|role|rel|width|height|dir|lang|open|hidden|disabled|checked|colspan|rowspan|rows|cols|tabindex|media|data-theme|data-tone|data-size|data-state|_cssText|rr_[a-zA-Z_]+|isSVG|aria-(?:hidden|expanded|selected|pressed|current|disabled))$/;
const covered = (text: string) => text.replace(/[^\s*]/g, "*");
/** A style may name a picture by its address. */
const plainStyle = (value: unknown) => (typeof value === "string" ? value.replace(/url\([^)]*\)/g, "none") : value);

function attributesOf(was: Bag): Bag {
  const kept: Bag = {};
  for (const [name, value] of Object.entries(was)) if (LOOKS.test(name)) kept[name] = name === "style" ? plainStyle(value) : name === "rel" && value !== "stylesheet" ? "" : value;
  return kept;
}

/** rrweb's kinds of node: 2 an element, 3 its text, 4 and 5 what a page does not show. */
function nodeOf(node: unknown): unknown {
  if (!isBag(node)) return node;
  const kind = node["type"];
  if (kind === 3) return { ...node, textContent: node["isStyle"] === true ? node["textContent"] : covered(String(node["textContent"] ?? "")) };
  if (kind === 4 || kind === 5) return { ...node, textContent: "" };
  const next: Bag = { ...node };
  if (isBag(node["attributes"])) next["attributes"] = attributesOf(node["attributes"]);
  if (Array.isArray(node["childNodes"])) next["childNodes"] = node["childNodes"].map(nodeOf);
  return next;
}

/** Of a change in the page (rrweb's kinds: 0 the page itself, 5 what a field holds). Adopted styles, media and what a script logged are left out. */
function changeOf(data: Bag): Bag | null {
  switch (data["source"]) {
    case 0:
      return {
        ...data,
        texts: list(data["texts"]).filter(isBag).map((one) => ({ ...one, value: one["value"] === null ? null : covered(String(one["value"])) })),
        attributes: list(data["attributes"]).filter(isBag).map((one) => ({ ...one, attributes: isBag(one["attributes"]) ? attributesOf(one["attributes"]) : {} })),
        adds: list(data["adds"]).filter(isBag).map((one) => ({ ...one, node: nodeOf(one["node"]) })),
      };
    case 5:
      return { ...data, text: covered(String(data["text"] ?? "")) };
    // Where the pointer was, a tap, a scroll, the window's size, a touch, a style's own rule, a selection: numbers.
    case 1: case 2: case 3: case 4: case 6: case 8: case 13: case 14:
      return data;
    default:
      return null;
  }
}

/** A recording's events, every word of them covered and no address in them. */
export function tidyRecording(events: readonly unknown[], origin: string): Bag[] {
  const kept: Bag[] = [];
  for (const event of events) {
    if (!isBag(event)) continue;
    const data = isBag(event["data"]) ? event["data"] : {};
    if (event["type"] === 2) kept.push({ ...event, data: { ...data, node: nodeOf(data["node"]) } });
    else if (event["type"] === 3) {
      const change = changeOf(data);
      if (change !== null) kept.push({ ...event, data: change });
    } else if (event["type"] === 4) kept.push({ ...event, data: { ...data, href: `${origin}/${typeof data["href"] === "string" && URL.canParse(data["href"]) ? areaOf(new URL(data["href"]).pathname) : ""}` } });
    // 5 is the SDK's own: each address asked for, each element pressed, by name. Its settings alone are kept.
    else if (event["type"] === 5) {
      if (data["tag"] === "options") kept.push(event);
    } else kept.push({ type: event["type"], timestamp: event["timestamp"], data: {} });
  }
  return kept;
}

/** What a recording says beside its events. */
export function tidyReplay(event: object, page: { readonly app: string; readonly path: string; readonly agent: string; readonly origin: string }): Bag {
  const { type, replay_id, replay_type, segment_id, replay_start_timestamp, timestamp, error_ids, trace_ids, event_id, environment, release, sdk, platform } = event as Bag;
  return {
    type, replay_id, replay_type, segment_id, replay_start_timestamp, timestamp, error_ids, trace_ids, event_id, environment, release, sdk, platform,
    urls: [`${page.origin}/${areaOf(page.path)}`],
    tags: { app: page.app, area: areaOf(page.path), browser: browserOf(page.agent) },
  };
}
