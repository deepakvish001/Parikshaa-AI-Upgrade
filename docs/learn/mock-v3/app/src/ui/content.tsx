import { useState, type ReactNode } from "react";
import { Languages, Info, X, Maximize2, ImageOff, RotateCw, BookA } from "lucide-react";
import { useT } from "../lib/core";
import { useTextLang, useTc, langAttr, type TextLang } from "../lib/textlang";
import { Seg, Modal, Toggle, Badge, Tick } from "./kit";

/* Learn launch pieces for content (P01 mock): the reading-language switch (F1 §3.8), the "English only" line,
   the Shabdkosh glossary (DSA-CP §16 #18), a Markdown table (PLAN D11) and the picture on its paper mat (F3 §3.8).
   The product versions: packages/web/src/learn/TextLang.tsx (P24), @parikshaa/brand/markdown tables and
   @parikshaa/brand/figure (P14), the glossary in LearnWorkspace (P46). */

/* ---------------- reading language ---------------- */

const BOTH: TextLang[] = ["en", "hi-Latn"];

/** "Reading language: English | Hinglish". Shown only when the item has both; `compact` for a pane head. */
export function TextLangSwitch({ langs = BOTH, compact, className }: { langs?: TextLang[]; compact?: boolean; className?: string }) {
  const t = useT();
  const [tl, set] = useTextLang();
  const label = t("Reading language", "Padhne ki bhasha", "पढ़ने की भाषा");
  if (langs.length < 2) return <OneLangNote />;
  return (
    <div className={`tl ${compact ? "compact" : ""} ${className ?? ""}`}>
      {!compact && (
        <span className="tl-l" aria-hidden="true">
          <Languages />
          {label}
        </span>
      )}
      <Seg
        label={label}
        value={tl}
        onChange={set}
        items={
          compact
            ? [
                { id: "en", label: "EN", aria: "EN: English" },
                { id: "hi-Latn", label: "HG", aria: "HG: Hinglish" },
              ]
            : [
                { id: "en", label: "English" },
                { id: "hi-Latn", label: "Hinglish" },
              ]
        }
      />
    </div>
  );
}

const SEEN = "pk-mock-onelang-seen";
function seen() {
  try {
    return sessionStorage.getItem(SEEN) === "1";
  } catch {
    return false;
  }
}

/** A one-language item (F1-A5): a quiet "English" pill; the line "only in English for now" only when the learner
    chose Hinglish themselves, or once per session as a note they can close. `intended`: English by design (the S3
    checkpoint), so never "for now", which would promise a translation that is not coming: only the pill. */
export function OneLangNote({ intended }: { intended?: boolean }) {
  const t = useT();
  const [tl, , explicit] = useTextLang();
  const [closed, setClosed] = useState(seen);
  const pill = (
    <span className="tl-only" lang="en">
      <Badge sq>English</Badge>
    </span>
  );
  if (tl === "en" || intended) return pill;
  if (explicit)
    return (
      <span className="tl-one">
        {pill}
        <span className="ln-faint">{t("This is in English only for now.", "Ye abhi sirf English me hai.", "यह अभी केवल अंग्रेज़ी में है।")}</span>
      </span>
    );
  if (closed) return pill;
  return (
    <span className="tl-note" role="note">
      <Info />
      <span className="grow">{t("This is in English only for now.", "Ye abhi sirf English me hai.", "यह अभी केवल अंग्रेज़ी में है।")}</span>
      <button
        className="icon-btn sm"
        onClick={() => {
          try {
            sessionStorage.setItem(SEEN, "1");
          } catch {
            /* storage blocked */
          }
          setClosed(true);
        }}
        aria-label={t("Close this note", "Ye note band karo", "यह नोट बंद करें")}
      >
        <X />
      </button>
    </span>
  );
}

/* ---------------- Shabdkosh (glossary) ---------------- */

export type GlossTerm = { term: string; en: string; hg: string };

export function GlossaryToggle({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) {
  const t = useT();
  const label = t("Glossary", "Shabdkosh", "शब्दकोश");
  return (
    <span className="gl-toggle">
      <BookA aria-hidden="true" />
      <span className="small" aria-hidden="true">
        {label}
      </span>
      <Toggle on={on} onChange={setOn} label={label} />
    </span>
  );
}

/** The terms of this statement with their meaning in the reading language. */
export function GlossaryList({ terms }: { terms: GlossTerm[] }) {
  const t = useT();
  const tc = useTc();
  const [tl] = useTextLang();
  return (
    <section className="gloss" aria-label={t("Glossary", "Shabdkosh", "शब्दकोश")}>
      <span className="eyebrow">
        <BookA />
        {t("Glossary: words in this statement", "Shabdkosh: is statement ke shabd", "शब्दकोश: इस प्रश्न के शब्द")}
      </span>
      <dl>
        {terms.map((g) => (
          <div key={g.term}>
            {/* the word is English; its meaning is in the reading language (also inside the English checkpoint) */}
            <dt lang="en">{g.term}</dt>
            <dd lang={langAttr(tl)}>{tc(g.en, g.hg)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A glossary word inside the statement: dotted underline while the glossary is on. */
export function Term({ on, children }: { on: boolean; children: ReactNode }) {
  return <span className={on ? "gl-term on" : "gl-term"}>{children}</span>;
}

/* ---------------- Markdown table (GFM pipe table → elements, never HTML) ---------------- */

export function MdTable({ label, head, rows, num = [] }: { label: string; head: ReactNode[]; rows: ReactNode[][]; num?: number[] }) {
  return (
    <div className="md-table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className="md-table">
        <thead>
          <tr>
            {head.map((h, k) => (
              <th key={k} scope="col" className={num.includes(k) ? "r" : ""}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, k) => (
                <td key={k} className={num.includes(k) ? "r num" : ""}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- pictures on the paper mat ---------------- */

export type PicState = "ok" | "loading" | "error" | "hidden";

/** A picture from a bundle: the encoder's WebP with width and height from the API, on the paper mat
    (--figure-mat) so a drawing on white stays readable on the black theme. The whole picture is the enlarge button. */
export function Figure({
  src,
  alt,
  caption,
  w,
  h,
  state = "ok",
  onRetry,
  open: openStart = false,
  small,
  lang,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  w: number;
  h: number;
  state?: PicState;
  onRetry?: () => void;
  open?: boolean;
  small?: boolean;
  /** The reading language of alt and caption (en / en-IN); the button and dialog words stay in the UI language. */
  lang?: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(openStart);
  if (state === "hidden")
    return (
      <p className="fig-alt" lang={lang}>
        {alt}
      </p>
    );
  if (state === "error")
    return (
      <figure className="fig">
        <div className="fig-fail" style={{ aspectRatio: `${w} / ${h}` }}>
          <ImageOff aria-hidden="true" />
          <b>{t("Picture did not load", "Picture load nahi hui", "चित्र लोड नहीं हुआ")}</b>
          <span className="small" lang={lang}>
            {alt}
          </span>
          <button className="btn sm" onClick={onRetry}>
            <RotateCw />
            {t("Try again", "Phir se try karo", "फिर कोशिश करें")}
          </button>
        </div>
        {caption && <figcaption lang={lang}>{caption}</figcaption>}
      </figure>
    );
  if (state === "loading")
    return (
      <figure className="fig">
        <div className="fig-mat">
          <div className="fig-skel" style={{ aspectRatio: `${w} / ${h}` }} role="img" aria-label={t("Picture is loading", "Picture load ho rahi hai", "चित्र लोड हो रहा है")} />
        </div>
        {caption && <figcaption lang={lang}>{caption}</figcaption>}
      </figure>
    );
  const enlarge = t("Enlarge picture", "Picture bada karo", "चित्र बड़ा करें");
  return (
    <figure className={`fig ${small ? "small" : ""}`}>
      {/* Named from its content: the UI-language verb, then the picture's alt in its own language. */}
      <button className="fig-btn" onClick={() => setOpen(true)}>
        <span className="sr-only">{enlarge}: </span>
        <span className="fig-mat">
          <img src={src} width={w} height={h} alt={alt} lang={lang} loading="lazy" decoding="async" />
        </span>
        <span className="fig-zoom" aria-hidden="true">
          <Maximize2 />
        </span>
      </button>
      {caption && <figcaption lang={lang}>{caption}</figcaption>}
      <Modal open={open} onClose={() => setOpen(false)} title={t("Picture", "Picture", "चित्र")} wide className="full fig-dialog">
        <div className="fig-mat big">
          <img src={src} width={w} height={h} alt={alt} lang={lang} />
        </div>
        {caption && (
          <p className="fig-cap-big" lang={lang}>
            {caption}
          </p>
        )}
      </Modal>
    </figure>
  );
}

/* Sample pictures, drawn by the team on white as an illustrator's export would be (no words inside: words go in the
   caption, which is translated; F1 §9 Q7, F3 §9 Q4). Inline SVG data so the single-file mock carries them. */
const pic = (w: number, h: number, body: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/><g fill="none" stroke="#1d1d22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`,
  )}`;

function dining() {
  const cx = 320;
  const cy = 205;
  let body = `<circle cx="${cx}" cy="${cy}" r="118" fill="#f2efe6"/>`;
  for (let k = 0; k < 5; k++) {
    const a = ((k * 72 - 90) * Math.PI) / 180;
    const f = ((k * 72 - 90 + 36) * Math.PI) / 180;
    const px = cx + Math.cos(a) * 78;
    const py = cy + Math.sin(a) * 78;
    const hx = cx + Math.cos(a) * 165;
    const hy = cy + Math.sin(a) * 165;
    body += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="26" fill="#ffffff"/>`;
    body += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="24" fill="#dfe6ff"/>`;
    // each philosopher holds the fork on their left (filled hand) and waits for the right one (dashed arc)
    const fx1 = cx + Math.cos(f) * 56;
    const fy1 = cy + Math.sin(f) * 56;
    const fx2 = cx + Math.cos(f) * 108;
    const fy2 = cy + Math.sin(f) * 108;
    body += `<path d="M${fx1.toFixed(1)} ${fy1.toFixed(1)} L${fx2.toFixed(1)} ${fy2.toFixed(1)}" stroke-width="5"/>`;
    const l = ((k * 72 - 90 - 30) * Math.PI) / 180;
    body += `<circle cx="${(cx + Math.cos(l) * 122).toFixed(1)}" cy="${(cy + Math.sin(l) * 122).toFixed(1)}" r="7" fill="#1d1d22"/>`;
    const r1 = ((k * 72 - 90 + 14) * Math.PI) / 180;
    const r2 = ((k * 72 - 90 + 30) * Math.PI) / 180;
    body += `<path d="M${(cx + Math.cos(r1) * 150).toFixed(1)} ${(cy + Math.sin(r1) * 150).toFixed(1)} A150 150 0 0 1 ${(cx + Math.cos(r2) * 150).toFixed(1)} ${(cy + Math.sin(r2) * 150).toFixed(1)}" stroke="#d9352a" stroke-dasharray="6 6"/>`;
  }
  return pic(640, 410, body);
}

/** A square with a dot in one corner and a triangle in the middle turned by `turn` quarter turns. */
function tile(x: number, y: number, s: number, corner: number, turn: number) {
  const pad = s * 0.18;
  const cs = [
    [x + pad, y + pad],
    [x + s - pad, y + pad],
    [x + s - pad, y + s - pad],
    [x + pad, y + s - pad],
  ][corner];
  const cx = x + s / 2;
  const cy = y + s / 2;
  const r = s * 0.17;
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6"/><circle cx="${cs[0]}" cy="${cs[1]}" r="${(s * 0.07).toFixed(1)}" fill="#1d1d22"/><path transform="rotate(${turn * 90} ${cx} ${cy})" d="M${cx} ${cy - r} L${(cx + r * 0.87).toFixed(1)} ${(cy + r / 2).toFixed(1)} L${(cx - r * 0.87).toFixed(1)} ${(cy + r / 2).toFixed(1)} Z" fill="#dfe6ff"/>`;
}

function seriesStem() {
  let body = "";
  for (let k = 0; k < 3; k++) body += tile(20 + k * 150, 20, 120, k, k);
  body += `<rect x="470" y="20" width="120" height="120" rx="6" stroke-dasharray="8 7" stroke="#6b6b73"/><path d="M515 66 q15 -22 30 -4 q8 12 -12 22 l0 10" stroke="#6b6b73"/><circle cx="533" cy="114" r="3" fill="#6b6b73" stroke="#6b6b73"/>`;
  return pic(610, 160, body);
}

const option = (corner: number, turn: number) => pic(160, 160, tile(20, 20, 120, corner, turn));

function venn() {
  return pic(420, 260, `<rect x="14" y="14" width="392" height="232" rx="10" stroke-width="2"/><circle cx="160" cy="130" r="82" fill="#dfe6ff" fill-opacity=".7"/><circle cx="260" cy="130" r="82" fill="#ffe6a8" fill-opacity=".7"/><circle cx="160" cy="130" r="82"/><circle cx="260" cy="130" r="82"/>`);
}

function clock() {
  let ticks = "";
  for (let k = 0; k < 12; k++) {
    const a = (k * 30 * Math.PI) / 180;
    ticks += `<path d="M${(160 + Math.sin(a) * 104).toFixed(1)} ${(160 - Math.cos(a) * 104).toFixed(1)} L${(160 + Math.sin(a) * 116).toFixed(1)} ${(160 - Math.cos(a) * 116).toFixed(1)}"/>`;
  }
  return pic(320, 320, `<circle cx="160" cy="160" r="126"/>${ticks}<path d="M160 160 L160 82" stroke-width="5"/><path d="M160 160 L222 196" stroke-width="4"/><circle cx="160" cy="160" r="6" fill="#1d1d22"/>`);
}

function bars() {
  const hs = [70, 120, 95, 150, 60];
  return pic(420, 260, `<path d="M40 220 L400 220 M40 220 L40 24" stroke-width="2"/>${hs.map((v, k) => `<rect x="${64 + k * 66}" y="${220 - v}" width="40" height="${v}" fill="${k === 3 ? "#ffe6a8" : "#dfe6ff"}"/>`).join("")}`);
}

export const PICS = {
  dining: { src: dining(), w: 640, h: 410 },
  stem: { src: seriesStem(), w: 610, h: 160 },
  opts: [option(3, 3), option(3, 0), option(0, 3), option(2, 3)].map((src) => ({ src, w: 160, h: 160 })),
  venn: { src: venn(), w: 420, h: 260 },
  clock: { src: clock(), w: 320, h: 320 },
  bars: { src: bars(), w: 420, h: 260 },
};

/** A multiple-choice option that is only a picture: named by its letter and the picture's alt (in the reading
    language). Once answered, right and wrong are an icon and a word (hidden text in the UI language), never the border
    colour alone (DESIGN-SYSTEM §8a, F3 §3.8). */
export function PicOption({ letter, src, alt, pressed, state, onClick, lang }: { letter: string; src: string; alt: string; pressed: boolean; state?: "right" | "wrong" | ""; onClick: () => void; lang?: string }) {
  const t = useT();
  const word = state === "right" ? t("Correct", "Sahi", "सही") : state === "wrong" ? t("Wrong", "Galat", "गलत") : "";
  return (
    <button className={`option pic-opt ${state ?? ""}`} aria-pressed={pressed} onClick={onClick}>
      <span className="pic-opt-h">
        <span className="opt-letter">{letter}</span>
        <span className="sr-only" lang={lang}>
          : {alt}.
        </span>
        {state === "right" && (
          <span className="pic-mark right">
            <Tick size={18} />
            {word}
          </span>
        )}
        {state === "wrong" && (
          <span className="pic-mark wrong">
            <X aria-hidden="true" />
            {word}
          </span>
        )}
      </span>
      <span className="fig-mat sm">
        <img src={src} width={160} height={160} alt="" />
      </span>
    </button>
  );
}
