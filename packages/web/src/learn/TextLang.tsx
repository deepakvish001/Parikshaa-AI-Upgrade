import { Languages } from "lucide-react";
import { PHONE_QUERY, Seg, useMedia } from "@parikshaa/brand/kit";
import { useLearn } from "./context.tsx";
import type { Tri } from "./screens.ts";
import { langOf, useTextLang, type TextLang } from "./text-lang.ts";
import "./text-lang.css";

/**
 * The reading-language switch and the one-language note (tracker row 142q, H6; F1 §3.8 + F1-A5, DESIGN-SYSTEM §8a;
 * the mock's `TextLangSwitch` and `OneLangNote`, docs/learn/mock-v3/app/src/ui/content.tsx), on the kit's `Seg`.
 * A chunk of its own: the lesson, the workspace, the editorial, aptitude and onboarding import it, and each of them
 * fetches it with the screen.
 *
 * - "Reading language: English | Hinglish"; on a phone, or with `compact` (a pane's head), `EN | HG`, each named in
 *   full for a screen reader ("English (EN)"). It changes the store (text-lang.ts): every content read on the page
 *   follows, and focus stays on the switch (no live region: the switch is its own feedback).
 * - Shown only when the item has both languages; an item in one shows `OneLangNote` instead.
 * - The `lang` of the content itself is the screen's to set (`langOf`), on the content only, never on a wrapper with
 *   Learn's own words in it.
 */

export const TL = {
  label: ["Reading language", "Padhne ki bhasha", "पढ़ने की भाषा"],
  en: ["English", "English", "English"],
  hg: ["Hinglish", "Hinglish", "Hinglish"],
  onlyEn: ["This is in English only for now.", "Ye abhi sirf English me hai.", "यह अभी केवल अंग्रेज़ी में है।"],
} as const satisfies Record<string, Tri>;

const BOTH: readonly TextLang[] = ["en", "hi-Latn"];
const SHORT: Readonly<Record<TextLang, string>> = { en: "EN", "hi-Latn": "HG" };
const NAME: Readonly<Record<TextLang, Tri>> = { en: TL.en, "hi-Latn": TL.hg };

export function TextLangSwitch({
  languages,
  served,
  compact,
  className,
}: {
  /** The item's reading languages (`textLanguages`); undefined (a server that did not say) shows nothing. */
  readonly languages: readonly TextLang[] | undefined;
  /** The language the item came in (`textLanguage`), for the note on a one-language item. */
  readonly served?: TextLang | undefined;
  /** `EN | HG` without the visible label (a pane's head); left out, a phone gets it and a wider screen the full words. */
  readonly compact?: boolean;
  readonly className?: string;
}) {
  const { t } = useLearn();
  const { textLang, setTextLang } = useTextLang();
  const phone = useMedia(PHONE_QUERY);
  if (languages === undefined) return null;
  if (!BOTH.every((lang) => languages.includes(lang))) return <OneLangNote served={served ?? languages[0] ?? "en"} {...(className === undefined ? {} : { className })} />;
  const short = compact ?? phone;
  const label = t(TL.label);
  return (
    <div className={`tl${short ? " tl-compact" : ""}${className === undefined ? "" : ` ${className}`}`}>
      {short ? null : (
        <span className="tl-l" aria-hidden="true">
          <Languages aria-hidden="true" />
          {label}
        </span>
      )}
      <Seg<TextLang>
        label={label}
        value={textLang}
        onChange={setTextLang}
        items={BOTH.map((id) => ({
          id,
          label: short ? (
            // Named "English (EN)", the visible EN in the name (WCAG 2.5.3, label in name). One hidden span holds the
            // whole name: split around the letters, a browser reads the hidden parts as blocks, "English ( EN )".
            <>
              <span className="ln-sr">{`${t(NAME[id])} (${SHORT[id]})`}</span>
              <span aria-hidden="true">{SHORT[id]}</span>
            </>
          ) : (
            t(NAME[id])
          ),
        }))}
      />
    </div>
  );
}

/**
 * An item in one language (F1-A5): a quiet pill with its language. The line "This is in English only for now." only
 * when the learner chose Hinglish themselves. F1-A5's other case, a note once a session for a learner whose
 * Hinglish came from the UI's language, cannot happen while Learn's UI is English only: Hinglish is always a choice.
 */
export function OneLangNote({ served = "en", className }: { readonly served?: TextLang; readonly className?: string }) {
  const { t } = useLearn();
  const { textLang, chosen } = useTextLang();
  return (
    <span className={`tl-one${className === undefined ? "" : ` ${className}`}`}>
      <span className="ln-badge tl-only" lang={langOf(served)}>
        {t(NAME[served])}
      </span>
      {chosen && served === "en" && textLang !== "en" ? <span className="ln-faint">{t(TL.onlyEn)}</span> : null}
    </span>
  );
}
