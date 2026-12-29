import { createHash } from "node:crypto";
import qrcode from "qrcode-generator";
import { BOLD_GLYPHS, TEXT_GLYPHS, type Glyphs } from "./profile-card-glyphs.js";

/**
 * The picture of an open profile (docs/learn/PROOF-BUILD.md P1): 1200 by 630, what a link to it shows in a chat or on
 * LinkedIn, and 1080 by 1920 for a phone's story, each with a QR code of the page's address. Made on the server from what
 * the page shows, so it never says more than the page does, and stops with it. The letters are outlines
 * (scripts/learn-card-glyphs.py): the picture is the same on every machine, with or without fonts.
 */

export type ProfileCardShape = "wide" | "story";
export const PROFILE_CARD_SIZES = { wide: { width: 1200, height: 630 }, story: { width: 1080, height: 1920 } } as const;

export interface ProfileCardData {
  readonly name: string;
  readonly username: string;
  readonly headline: string;
  readonly site: string;
  /** The page's whole address. */
  readonly url: string;
  /** At most four, the first ones first. */
  readonly numbers: readonly { readonly value: string; readonly what: string }[];
}

const INK = "#f6f7f9";
const SOFT = "#cdd1d9";
const FAINT = "#a2a8b4";
const BLUE = "#8fb4ff";

const known = (text: string): boolean => [...text].every((c) => c in TEXT_GLYPHS);
/** As the card can write it, else null: a name in Devanagari, or with an emoji in it. */
const written = (text: string): string | null => {
  const clean = text.normalize("NFC").replace(/['\u2018]/g, "\u2019").replace(/\s+/g, " ").trim();
  return clean !== "" && known(clean) ? clean : null;
};
const widthOf = (text: string, face: Glyphs, size: number): number => ([...text].reduce((n, c) => n + (face[c]?.[0] ?? 0), 0) * size) / 1000;

interface Style {
  readonly size: number;
  readonly bold?: boolean;
  readonly fill: string;
  readonly max: number;
  readonly centre?: boolean;
}
/** One line: made smaller down to three quarters where it is too long, then cut. */
function line(text: string, x: number, y: number, { size, bold = false, fill, max, centre = false }: Style): string {
  const face = bold ? BOLD_GLYPHS : TEXT_GLYPHS;
  let shown = text;
  const fit = Math.max(size * 0.75, Math.min(size, (size * max) / Math.max(1, widthOf(text, face, size))));
  while (shown.length > 1 && widthOf(shown, face, fit) > max) shown = `${shown.replace(/\u2026$/, "").slice(0, -1).trimEnd()}\u2026`;
  let at = 0;
  const shapes = [...shown].map((c) => {
    const [w, d] = face[c]!;
    const out = d === "" ? "" : `<path transform="translate(${at} 0)" d="${d}"/>`;
    at += w;
    return out;
  });
  const left = centre ? x - (at * fit) / 2000 : x;
  return `<g fill="${fill}" transform="translate(${left.toFixed(1)} ${y}) scale(${(fit / 1000).toFixed(5)})">${shapes.join("")}</g>`;
}

const mark = (x: number, y: number, size: number) =>
  `<g transform="translate(${x} ${y}) scale(${size / 100})"><path fill="${INK}" d="M12 4H59A23 23 0 0 1 59 50H46V35H59A8 8 0 0 0 59 19H27V58.4L12 43.4Z"/><path fill="#3ddc8c" d="M23.3 61.7 36 74.4 55.7 54.7 66.3 65.3 36 95.6 12.7 72.3Z"/></g>`;

/** Black on white with its quiet edge of four, whatever the card's own colours are: a camera reads that. */
function qr(url: string, x: number, y: number, size: number): string {
  const code = qrcode(0, "M");
  code.addData(url);
  code.make();
  const n = code.getModuleCount();
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (code.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  return `<g transform="translate(${x} ${y})"><rect width="${size}" height="${size}" rx="${size * 0.06}" fill="#ffffff"/><path transform="scale(${size / (n + 8)})" fill="#000000" shape-rendering="crispEdges" d="${d}"/></g>`;
}

const numbers = (all: ProfileCardData["numbers"], x: number, y: number, width: number, height: number, size: number): string => {
  const list = all.slice(0, 4);
  const gap = 16;
  const each = (width - gap * (list.length - 1)) / Math.max(1, list.length);
  return list
    .map((n, i) => {
      const left = x + i * (each + gap);
      return `<rect x="${left}" y="${y}" width="${each}" height="${height}" rx="18" fill="#0b0c0f" stroke="#2d313a" stroke-width="2"/>${line(n.value, left + 22, y + height * 0.55, { size, bold: true, fill: INK, max: each - 44 })}${line(n.what, left + 22, y + height * 0.82, { size: size * 0.42, fill: FAINT, max: each - 36 })}`;
    })
    .join("");
};

export function profileCardSvg(shape: ProfileCardShape, card: ProfileCardData): string {
  const { width, height } = PROFILE_CARD_SIZES[shape];
  // A name the card cannot write is not spelled wrong: the username, which it always can, stands in its place.
  const name = written(card.name);
  const title = name ?? `@${card.username}`;
  const headline = written(card.headline);
  const site = written(card.site) ?? "Parikshaa";
  const url = card.url.replace(/^https?:\/\//, "");
  const ground = `<rect width="${width}" height="${height}" fill="#000000"/><rect width="${width}" height="10" fill="#2f66ff"/>`;
  const body =
    shape === "wide"
      ? [
          mark(64, 58, 50),
          line(site, 128, 97, { size: 36, bold: true, fill: INK, max: 700 }),
          line(title, 64, 226, { size: 76, bold: true, fill: INK, max: 760 }),
          name === null ? "" : line(`@${card.username}`, 64, 280, { size: 34, fill: BLUE, max: 760 }),
          headline === null ? "" : line(headline, 64, 334, { size: 30, fill: SOFT, max: 760 }),
          qr(card.url, 876, 64, 260),
          numbers(card.numbers, 64, 382, 1072, 140, 56),
          line(url, 64, 580, { size: 28, fill: FAINT, max: 1072 }),
        ]
      : [
          mark(90, 190, 76),
          line(site, 186, 248, { size: 52, bold: true, fill: INK, max: 800 }),
          line(title, 90, 480, { size: 112, bold: true, fill: INK, max: 900 }),
          name === null ? "" : line(`@${card.username}`, 90, 566, { size: 50, fill: BLUE, max: 900 }),
          headline === null ? "" : line(headline, 90, 640, { size: 42, fill: SOFT, max: 900 }),
          numbers(card.numbers.slice(0, 2), 90, 720, 900, 220, 88),
          numbers(card.numbers.slice(2, 4), 90, 956, 900, 220, 88),
          qr(card.url, 330, 1240, 420),
          line(url, 540, 1730, { size: 38, fill: SOFT, max: 900, centre: true }),
        ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${ground}${body.join("")}</svg>`;
}

export const cardMark = (svg: string): string => createHash("sha256").update(svg).digest("hex").slice(0, 16);

const KEPT = 60;
const made = new Map<string, Promise<Buffer>>();
/** One picture is drawn at a time: each is a few megabytes while it is. */
let last: Promise<unknown> = Promise.resolve();

/** The card as a PNG. Drawn once while it says the same. */
export function profileCardPng(svg: string): Promise<Buffer> {
  const key = cardMark(svg);
  const hit = made.get(key);
  if (hit !== undefined) return hit;
  const drawn = last.then(async () => {
    const { default: sharp } = await import("sharp");
    return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, colours: 64 }).toBuffer();
  });
  last = drawn.catch(() => undefined);
  made.set(key, drawn);
  if (made.size > KEPT) made.delete(made.keys().next().value!);
  drawn.catch(() => made.delete(key));
  return drawn;
}
