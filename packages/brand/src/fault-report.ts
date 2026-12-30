/**
 * What a page says of its own fault, to `POST /api/client-errors` (packages/api/src/client-errors.ts): the kind of
 * error, the places in our own files, the screen and the browser. An error's message can hold what a learner wrote or
 * who they are, so it goes only when it is one of the sentences engines say of a mistake in code, which hold names of
 * ours alone. A fault with no place in our files (an extension's, a script of another site) is not ours to tell.
 */

const NAME = "[A-Za-z_$][\\w$]{0,60}";
/** The same list as the server's KNOWN, which refuses any other (fault-report.test.ts holds the two together). */
export const KNOWN = new RegExp(
  `^(?:Cannot (?:read|set) properties of (?:undefined|null) \\((?:reading|setting) '${NAME}'\\)` +
    `|(?:${NAME}\\.){0,6}${NAME} is not (?:a function|defined|a constructor|iterable)` +
    `|(?:undefined|null) is not an object \\(evaluating '(?:${NAME}\\.){0,6}${NAME}'\\)` +
    `|(?:${NAME}\\.){0,6}${NAME} is (?:undefined|null)` +
    `|Maximum call stack size exceeded|too much recursion)$`,
);

/** A page tells so many, and each only once. */
const MOST = 5;
const told = new Set<string>();

export interface Frame {
  readonly fn?: string;
  readonly file: string;
  readonly line: number;
  readonly col: number;
}

/** Places in our own files: "at fn (https://site/assets/x.js:1:2)" in Chrome, "fn@https://site/assets/x.js:1:2" in Firefox and Safari. */
export function framesOf(stack: string, origin: string): Frame[] {
  const frames: Frame[] = [];
  for (const line of stack.split("\n")) {
    const place = /(https?:\/\/[^\s/()@]+)(\/(?:console\/)?assets\/[\w.-]{1,100}\.js):(\d{1,8}):(\d{1,9})\)?$/.exec(line.trim());
    if (place === null || place[1] !== origin || Number(place[3]) < 1) continue;
    const fn = (/^\s*at (?:async )?(.+?) \(/.exec(line) ?? /^([^@]+)@/.exec(line.trim()))?.[1];
    frames.push({ ...(fn !== undefined && /^[\w$.<> ]{1,80}$/.test(fn) ? { fn } : {}), file: place[2]!, line: Number(place[3]), col: Number(place[4]) });
    if (frames.length === 12) break;
  }
  return frames;
}

/** Which screen, in the address's own words: "practice/problems", "jobs", "u"; the site, a code, a username are left out. */
export function areaOf(pathname: string): string {
  const practice = /^\/practice\/[^/]+(?:\/([a-z-]{1,30})(?=\/|$))?/.exec(pathname);
  if (practice !== null) return practice[1] === undefined ? "practice" : `practice/${practice[1]}`;
  return /^\/([a-z-]{1,30})(?=\/|$)/.exec(pathname)?.[1] ?? "";
}

export function browserOf(agent: string): string {
  for (const [name, at] of [["Edge", /Edg\w*\/(\d{1,4})/], ["Firefox", /(?:Firefox|FxiOS)\/(\d{1,4})/], ["Chrome", /(?:Chrome|CriOS)\/(\d{1,4})/], ["Safari", /Version\/(\d{1,4}).*Safari/]] as const) {
    const found = at.exec(agent)?.[1];
    if (found !== undefined) return `${name} ${found}`;
  }
  return "Other";
}

export async function report(app: "web" | "console", error: unknown): Promise<void> {
  if (!(error instanceof Error)) return;
  const frames = framesOf(error.stack ?? "", location.origin);
  const type = /^[A-Za-z]{1,40}$/.test(error.name) ? error.name : "Error";
  const key = `${type} ${frames[0]?.file}:${frames[0]?.line}:${frames[0]?.col}`;
  if (frames.length === 0 || told.has(key) || told.size >= MOST) return;
  told.add(key);
  const build = document.querySelector<HTMLMetaElement>('meta[name="parikshaa-build"]')?.content ?? "";
  await fetch("/api/client-errors", {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      app,
      type,
      ...(KNOWN.test(error.message) ? { said: error.message } : {}),
      area: areaOf(location.pathname),
      browser: browserOf(navigator.userAgent),
      ...(/^[0-9a-f]{7,40}$/.test(build) ? { build } : {}),
      frames,
    }),
  });
}
