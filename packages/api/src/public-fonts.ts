import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

/**
 * The outside pages' typefaces (DESIGN-SYSTEM §0): the woff2 files Learn itself is built with, read from the same
 * packages (brand fonts/, learn-look.css and fonts.css), never a copy kept here. The API serves them at `/site/-/fonts/<name>.<hash>.woff2`, which
 * is one address for a site's own pages, for the pages at the root on Vercel (it hands every `/site/…` to the API) and
 * for a server without the clients; no site can be called `-`. The hash is of the file, so an address never changes
 * what it holds and may be kept for a year.
 */

interface Face {
  readonly name: string;
  readonly file: string;
  readonly family: string;
  readonly weight: string;
  readonly range: string;
}

const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
/** The rupee sign is in the second Instrument file: a browser fetches it only for a page that has one. */
const LATIN_EXT = "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

export const PUBLIC_FACES: readonly Face[] = [
  { name: "instrument-sans", file: "@parikshaa/brand/fonts/instrument-sans-87-latin.woff2", family: "Instrument Sans", weight: "400 700", range: LATIN },
  { name: "instrument-sans-ext", file: "@parikshaa/brand/fonts/instrument-sans-87-latin-ext.woff2", family: "Instrument Sans", weight: "400 700", range: LATIN_EXT },
  { name: "headline", file: "@parikshaa/brand/fonts/instrument-sans-77-headline.woff2", family: "Instrument Headline", weight: "600", range: LATIN },
  { name: "jetbrains-mono", file: "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", family: "JetBrains Mono", weight: "400", range: LATIN },
];

const FOLDER = "/site/-/fonts/";
const from = createRequire(import.meta.url);
const files = new Map(
  PUBLIC_FACES.map((face) => {
    const bytes = readFileSync(from.resolve(face.file));
    return [face.name, { bytes, at: `${face.name}.${createHash("sha256").update(bytes).digest("hex").slice(0, 12)}.woff2` }] as const;
  }),
);

const address = (name: string): string => `${FOLDER}${files.get(name)!.at}`;
/** The words' face, on every page. */
export const TEXT_FONT = address("instrument-sans");
/** The narrow one the home page's largest headings stand in. */
export const HEADLINE_FONT = address("headline");
/** The code's, preloaded only where code is at the top. */
export const CODE_FONT = address("jetbrains-mono");

/** A font by the last part of its address; null when there is none of that name and hash. */
export function publicFont(file: string): Buffer | null {
  for (const { bytes, at } of files.values()) if (at === file) return bytes;
  return null;
}

/**
 * What stands in until a font has come: the phone's or computer's own, scaled so that a line takes the room it takes in
 * ours. The faces are `font-display: swap`: a visit reads at once and always ends in our own letters (owner, 28 Dec 2026;
 * `optional` left a whole first visit in Arial). A line may still break anew in the change on some machine and width, so
 * the home page, the first thing anyone sees of us, has its two faces before anything is drawn (`CARRIED`).
 * Each number is our face's width over the other's for the pages' own words at that weight, then moved by under one and a half percent to where the landing page's lines break alike at the most
 * widths. learn-public.spec.ts (e2e) measures both against the real files in Chromium, so a wrong one is not missed.
 * Arial and Liberation Sans share their widths; Roboto is what a phone with Android has.
 */
export const STAND_INS = [
  { family: "Instrument near Arial", local: { 400: ["Arial", "Liberation Sans"], 700: ["Arial Bold", "Arial-BoldMT", "Liberation Sans Bold"] }, size: { 400: 87.1, 700: 83.7 }, up: 97, down: 25 },
  { family: "Instrument near Roboto", local: { 400: ["Roboto", "Roboto Regular"], 700: ["Roboto Bold", "Roboto-Bold"] }, size: { 400: 88.3, 700: 89.3 }, up: 97, down: 25 },
  { family: "Headline near Arial", local: { 400: [], 700: ["Arial Bold", "Arial-BoldMT", "Liberation Sans Bold"] }, size: { 400: 100, 700: 74.9 }, up: 97, down: 25 },
  { family: "Headline near Roboto", local: { 400: [], 700: ["Roboto Bold", "Roboto-Bold"] }, size: { 400: 100, 700: 79.5 }, up: 97, down: 25 },
  { family: "Mono near Courier", local: { 400: ["Courier New", "Liberation Mono", "Menlo Regular", "Droid Sans Mono", "DejaVu Sans Mono"], 700: [] }, size: { 400: 100, 700: 100 }, up: 102, down: 30 },
] as const;

const percent = (n: number) => `${Math.round(n * 10) / 10}%`;
export const FONT_CSS: string = [
  ...PUBLIC_FACES.map((f) => `@font-face{font-family:"${f.family}";font-style:normal;font-display:swap;font-weight:${f.weight};src:url("${address(f.name)}") format("woff2");unicode-range:${f.range}}`),
  ...STAND_INS.flatMap((s) =>
    ([400, 700] as const).flatMap((w) =>
      s.local[w].length === 0
        ? []
        : [`@font-face{font-family:"${s.family}";font-weight:${w === 400 ? "100 500" : "600 900"};src:${s.local[w].map((l) => `local("${l}")`).join(",")};size-adjust:${percent(s.size[w])};ascent-override:${percent((s.up * 100) / s.size[w])};descent-override:${percent((s.down * 100) / s.size[w])};line-gap-override:0%}`],
    ),
  ),
].join("");

export const TEXT_FAMILY = `"Instrument Sans","Instrument near Arial","Instrument near Roboto",system-ui,-apple-system,"Segoe UI",sans-serif`;
export const HEADLINE_FAMILY = `"Instrument Headline","Headline near Arial","Headline near Roboto",${TEXT_FAMILY}`;
export const CODE_FAMILY = `"JetBrains Mono","Mono near Courier",ui-monospace,SFMono-Regular,Consolas,monospace`;

/**
 * The words' and the headline's faces as the home page carries them (40 KB, which a first visit asks for anyway): family,
 * weight, range and the file, which theme.js makes into faces before the first paint. In the stylesheet itself they are
 * read a moment after it, and the page was drawn in the stand-in first (measured 28 Dec 2026: 9 visits of 12, whatever
 * `font-display` said). Without a script the stylesheet's own faces come as on any other page.
 */
export const CARRIED: string = JSON.stringify(
  PUBLIC_FACES.filter((f) => f.name === "instrument-sans" || f.name === "headline").map((f) => [f.family, f.weight, f.range, files.get(f.name)!.bytes.toString("base64")]),
);
