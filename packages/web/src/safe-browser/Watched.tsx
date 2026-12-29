import { useState } from "react";
import type { Notice } from "../api.ts";
import { GateShell } from "../components/Chrome.tsx";
import { uiLocaleOf, usePreferences } from "../i18n.tsx";
import { LevelNotice } from "../strict/LevelNotice.tsx";

/** How a company's test is watched, every line of it, before the privacy notice and the rest of the steps. */
export default function Watched({ test, onAgree }: { readonly test: NonNullable<Notice["test"]>; readonly onAgree: () => void }) {
  const { language } = usePreferences();
  const hindi = uiLocaleOf(language) === "hi";
  const [agreed, setAgreed] = useState(false);
  return (
    <GateShell width="reading">
      <section className="gate-card seb-guide" aria-labelledby="seb-title">
        <h1 id="seb-title">{hindi ? "शुरू करने से पहले" : "Before you begin"}</h1>
        <LevelNotice test={test} />
        <label className="inline">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /> {hindi ? "मैंने यह पढ़ लिया है और सहमत हूँ।" : "I have read this, and I agree."}
        </label>
        <button type="button" disabled={!agreed} onClick={onAgree}>
          {hindi ? "आगे" : "Next"}
        </button>
      </section>
    </GateShell>
  );
}
