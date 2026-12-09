import { useState } from "react";
import { Seg } from "@parikshaa/brand/kit";
import type { ContestNotice } from "./client.ts";

/**
 * A contest's privacy notice (docs/learn/CONTEST.md §7.3): the organisation's, and the lines this contest's
 * proctoring adds, in English and हिंदी. What happens by itself comes first, so no one agrees without seeing it. The
 * learner's agreement records this notice by its version and hash, so what is shown here is exactly what they agree to.
 */

const HEAD = {
  en: { who: "Who collects it", why: "Why", automatic: "In this contest, these things happen by themselves:", collected: "What is collected", keep: "How long it is kept", rights: "Your rights", ask: "Questions or complaints", days: "days" },
  hi: { who: "कौन लेता है", why: "क्यों", automatic: "इस प्रतियोगिता में ये चीज़ें अपने आप होती हैं:", collected: "क्या लिया जाता है", keep: "कितने दिन रखा जाता है", rights: "आपके अधिकार", ask: "सवाल या शिकायत", days: "दिन" },
} as const;

export function NoticeText({ notice, headingLevel = 3 }: { readonly notice: ContestNotice; readonly headingLevel?: 2 | 3 }) {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const words = HEAD[lang];
  const H = `h${headingLevel}` as "h2" | "h3";
  const automatic = lang === "en" ? notice.contest.automatic : notice.contest.hi.automatic;
  const lines = lang === "en" ? notice.contest.lines : notice.contest.hi.lines;
  const collected = lang === "en" ? notice.collected : notice.translations.hi.collected;
  const rights = lang === "en" ? notice.rights : notice.translations.hi.rights;
  return (
    <div className="ct-notice">
      <Seg
        label="Language of the notice"
        value={lang}
        onChange={setLang}
        items={[
          { id: "en", label: "English" },
          { id: "hi", label: <span lang="hi">हिंदी में पढ़ें</span> },
        ]}
      />
      <div lang={lang} data-content>
        <p>
          <b>{words.who}:</b> {notice.controllerName}. <b>{words.why}:</b> {notice.purpose}
        </p>
        {automatic.length === 0 ? null : (
          <section className="ct-notice-auto">
            <H>{words.automatic}</H>
            <ul>
              {automatic.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <H>{words.collected}</H>
          <ul>
            {[...lines, ...collected].map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <section>
          <H>{words.keep}</H>
          <p>
            {notice.retentionDays} {words.days}
          </p>
        </section>
        <section>
          <H>{words.rights}</H>
          <ul>
            {rights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <p className="ct-small">
          <b>{words.ask}:</b> {notice.grievance.name}, <a href={`mailto:${notice.grievance.email}`}>{notice.grievance.email}</a>
        </p>
      </div>
    </div>
  );
}
