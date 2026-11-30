import { useState } from "react";
import { Clock, HardDrive, TriangleAlert, Lightbulb, CodeXml, ThumbsUp, ThumbsDown, Sparkles, ArrowRight, BookOpen, ListChecks } from "lucide-react";
import { Link, useT } from "../lib/core";
import { useAi } from "../lib/state";
import { useVariant } from "../lib/variant";
import { DOCS, type CodeLang, type DocKey } from "../lib/dryrun-docs";
import { Badge, Level, Code, Seg, Tabs, PenNote, Hl } from "../ui/kit";
import { DryRun } from "../ui/dryrun";
import { TextLangSwitch } from "../ui/content";
import { useTc, useTextLang, langAttr } from "../lib/textlang";

/* ---------------- code shown in the Code section ---------------- */

const BEST = `vector<int> pairWithSum(vector<int>& a, long long target) {
    int L = 0, R = a.size() - 1;
    while (L < R) {
        long long sum = (long long)a[L] + a[R];
        if (sum == target) return {L, R};
        if (sum < target) L++;
        else R--;
    }
    return {-1};
}`;
const CODE: Record<string, string> = {
  "C++": BEST,
  Java: `int[] pairWithSum(int[] a, long target) {
    int L = 0, R = a.length - 1;
    while (L < R) {
        long sum = (long) a[L] + a[R];
        if (sum == target) return new int[]{L, R};
        if (sum < target) L++;
        else R--;
    }
    return new int[]{-1};
}`,
  Python: `def pair_with_sum(a, target):
    L, R = 0, len(a) - 1
    while L < R:
        s = a[L] + a[R]   # Python ints never overflow
        if s == target: return [L, R]
        if s < target: L += 1
        else: R -= 1
    return [-1]`,
  JavaScript: `function pairWithSum(a, target) {
  let L = 0, R = a.length - 1;
  while (L < R) {
    const sum = a[L] + a[R]; // safe below 2^53
    if (sum === target) return [L, R];
    if (sum < target) L++;
    else R--;
  }
  return [-1];
}`,
};

/* ---------------- editorial page ---------------- */

export function EditorialBody() {
  const t = useT();
  const ai = useAi();
  const tc = useTc();
  const [tl] = useTextLang();
  const la = langAttr(tl);
  const [ap, setAp] = useState<"brute" | "better" | "best">("best");
  const [lang, setLang] = useState("C++");
  // Mock switches: which layer the player shows, the table / code views, the expand dialog and the sideways-scroll
  // fallback instead of the narrow layout (VAR="dry=stack,dryt=table,dryc=on,dryx=open,dryn=off").
  const [layerV, setLayerV] = useVariant("dry", "array");
  const setLayer = (v: DocKey) => setLayerV(v);
  const [dryt] = useVariant("dryt", "stage");
  const [dryc] = useVariant("dryc", "off");
  const [dryx] = useVariant("dryx", "closed");
  const [dryn] = useVariant("dryn", "on");
  const layer = (layerV in DOCS ? layerV : "array") as DocKey;
  const doc = DOCS[layer];
  // The highlighted line follows the code tab the learner reads (F2: codeLang = the Code pane's language).
  const playerLang: CodeLang = lang === "Java" || lang === "Python" ? lang : "C++";
  return (
    <article className="edi">
      <header className="page-head" style={{ marginBottom: 8 }}>
        <div className="grow">
          <div className="ed-eyebrow">
            <div className="eyebrow">{t("Editorial", "Editorial", "हल")} · Two pointers</div>
            <TextLangSwitch />
          </div>
          <h1 className="h1">Pair with target sum</h1>
          <div className="row wrap g8 mt12">
            <Level n={2} />
            <Badge icon={<Clock />}>{t("8 min read", "8 min padhai", "8 मिनट")}</Badge>
            <Badge tone="tick">{t("Reviewed by an expert", "Expert ne jaancha", "विशेषज्ञ ने जाँचा")}</Badge>
          </div>
        </div>
        <div className="page-actions">
          <Link to="problem" className="btn">
            <CodeXml />
            {t("Back to the problem", "Problem par wapas", "प्रश्न पर वापस")}
          </Link>
        </div>
      </header>

      {/* lang goes on the content (headings, prose, notes), not on wrappers that also hold UI-language chrome. */}
      <div className="edi-paper margin-page">
        <section id="e-idea" lang={la}>
          <h2 className="edi-h2">
            <span className="edi-n">1</span>
            {tc("The idea in one line", "Ek line me idea", "एक पंक्ति में विचार")}
          </h2>
          <p className="prose">
            {tc(
              "Because the array is sorted, the smallest and largest numbers sit at the two ends. If their sum is too small, only moving the left end can help; if it is too big, only the right end can.",
              "Array sorted hai, isliye sabse chhota aur sabse bada dono kinaron par hain. Sum chhota ho to sirf baayan kinara madad karega; bada ho to sirf daayan.",
              "ऐरे क्रमबद्ध है, इसलिए सबसे छोटा और सबसे बड़ा दोनों सिरों पर हैं।",
            )}
          </p>
          <aside className="margin-note">
            <PenNote>{tc("sorted → two ends", "sorted → do kinare", "क्रमबद्ध → दो सिरे")}</PenNote>
          </aside>
        </section>

        <section id="e-approach" lang={la}>
          <h2 className="edi-h2">
            <span className="edi-n">2</span>
            {tc("Three ways, from slow to fast", "Teen tareeke, dheeme se tez", "तीन तरीके")}
          </h2>
          <Seg
            value={ap}
            onChange={setAp}
            items={[
              { id: "brute", label: tc("Brute · O(n²)", "Brute · O(n²)", "ब्रूट · O(n²)") },
              { id: "better", label: tc("Better · O(n log n)", "Better · O(n log n)", "बेहतर · O(n log n)") },
              { id: "best", label: tc("Best · O(n)", "Best · O(n)", "सर्वोत्तम · O(n)") },
            ]}
          />
          <div className="approach">
            {ap === "brute" && (
              <p className="prose">{tc("Try every pair i < j. Simple and correct, but n = 2 · 10⁵ means about 2 · 10¹⁰ pairs: far beyond one second.", "Har pair i < j try karo. Sahi hai, par n = 2 · 10⁵ par 2 · 10¹⁰ pairs: ek second se bahut zyada.", "हर जोड़ी आज़माएँ।")}</p>
            )}
            {ap === "better" && (
              <p className="prose">{tc("For each a[i], binary search for target − a[i] in the rest. Fast enough, but it ignores that both ends move together.", "Har a[i] ke liye target − a[i] ko binary search karo. Kaafi tez, par dono kinaron ka faayda nahi.", "बाइनरी सर्च।")}</p>
            )}
            {ap === "best" && (
              <>
                <p className="prose">{tc("Two pointers: start L at 0 and R at n − 1, compare the sum with the target, and move exactly one pointer each step. Every step throws away one number for good, so it ends in at most n steps.", "Two pointers: L = 0, R = n − 1; sum ko target se milao aur har kadam ek hi pointer hilao. Har kadam ek number hamesha ke liye hatata hai, isliye n kadam me khatam.", "दो पॉइंटर: हर कदम एक पॉइंटर।")}</p>
                <div className="cx">
                  <span>
                    <Clock /> O(n) {tc("time", "samay", "समय")}
                  </span>
                  <span>
                    <HardDrive /> O(1) {tc("space", "jagah", "स्थान")}
                  </span>
                </div>
              </>
            )}
          </div>
        </section>

        <section id="e-dry">
          <h2 className="edi-h2" lang={la}>
            <span className="edi-n">3</span>
            {tc("Watch it run", "Chalte hue dekho", "चलते हुए देखें")}
          </h2>
          <div className="dry-meta">
            <p className="muted small grow">
              <span className="mono">{doc.input.replace(/\n/g, " · ")}</span> · {t("every frame comes from running the reference code", "har frame reference code chala kar bana hai", "हर फ़्रेम कोड चलाकर बना")}
            </p>
            <span className="mock-switch">
              <span className="tiny faint">{t("Mock: layer", "Mock: layer", "मॉक: परत")}</span>
              <Seg
                label={t("Mock: which dry run", "Mock: kaunsa dry run", "मॉक: कौन सा ड्राई रन")}
                value={layer}
                onChange={setLayer}
                items={[
                  { id: "array", label: t("Array", "Array", "ऐरे") },
                  { id: "stack", label: t("Stack", "Stack", "स्टैक") },
                  { id: "grid", label: t("Grid", "Grid", "ग्रिड") },
                ]}
              />
            </span>
          </div>
          <DryRun key={`${layer}-${dryt}-${dryc}-${dryx}-${dryn}`} doc={doc} codeLang={playerLang} table={dryt === "table"} codeOpen={dryc === "on"} expanded={dryx === "open"} narrow={dryn !== "off"} start={dryt === "table" || dryx === "open" ? 2 : 0} />
        </section>

        <section id="e-code">
          <h2 className="edi-h2" lang={la}>
            <span className="edi-n">4</span>
            {tc("Code", "Code", "कोड")}
          </h2>
          <Tabs
            value={lang}
            onChange={setLang}
            items={Object.keys(CODE).map((k) => ({ id: k, label: k }))}
          />
          <Code code={CODE[lang]} hl={lang === "C++" || lang === "Java" ? [4] : []} />
          <aside className="margin-note" style={{ top: 150 }} lang={la}>
            <PenNote>{tc("long long, not int!", "long long, int nahi!", "long long, int नहीं!")}</PenNote>
          </aside>
        </section>

        <section id="e-mistakes" lang={la}>
          <h2 className="edi-h2">
            <span className="edi-n">5</span>
            {tc("Where people slip", "Log kahan fisalte hain", "लोग कहाँ फिसलते हैं")}
          </h2>
          <div className="slips">
            <div className="slip">
              <TriangleAlert />
              <div>
                <b>{tc("Overflow on the sum", "Sum par overflow", "योग पर ओवरफ़्लो")}</b>
                <p className="small muted">
                  {tc("Two values up to 1.5 · 10⁹ add to 3 · 10⁹; an int stops near 2.1 · 10⁹. Use ", "Do values 1.5 · 10⁹ tak, jod 3 · 10⁹; int 2.1 · 10⁹ par rukta hai. Use karo ", "int 2.1 · 10⁹ पर रुकता है।")}
                  <code className="inl">long long</code>.
                </p>
              </div>
            </div>
            <div className="slip">
              <TriangleAlert />
              <div>
                <b>{tc("L ≤ R instead of L < R", "L < R ki jagah L ≤ R", "L < R की जगह L ≤ R")}</b>
                <p className="small muted">{tc("That pairs a number with itself when the target is twice that number.", "Isse number khud se jud jaata hai jab target uska double ho.", "संख्या खुद से जुड़ जाती है।")}</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="edi-foot">
          <span className="small muted">{t("Did this help?", "Kaam aaya?", "काम आया?")}</span>
          <button className="btn sm">
            <ThumbsUp />
            {t("Yes", "Haan", "हाँ")}
          </button>
          <button className="btn sm">
            <ThumbsDown />
            {t("Not really", "Nahi", "नहीं")}
          </button>
          <span className="grow" />
          <button className="btn sm ai" onClick={() => ai.setOpen(true)}>
            <Sparkles />
            {t("Ask about this editorial", "Is editorial par poochho", "इस हल पर पूछें")}
          </button>
        </footer>
      </div>
    </article>
  );
}

export function EditorialRail() {
  const t = useT();
  const items = [
    ["e-idea", t("The idea", "Idea", "विचार")],
    ["e-approach", t("Three ways", "Teen tareeke", "तीन तरीके")],
    ["e-dry", t("Watch it run", "Chalte dekho", "चलते देखें")],
    ["e-code", t("Code", "Code", "कोड")],
    ["e-mistakes", t("Where people slip", "Kahan fisalte", "कहाँ फिसलते")],
  ];
  return (
    <>
      <section className="card pad col g8 toc">
        <span className="eyebrow">{t("On this page", "Is page par", "इस पेज पर")}</span>
        {items.map(([id, l], i) => (
          <a
            key={id}
            href={`#${id}`}
            className={i === 2 ? "on" : ""}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <span className="num">{i + 1}</span>
            {l}
          </a>
        ))}
      </section>
      <section className="card pad col g10">
        <span className="h3">{t("Practise the pattern", "Pattern ki practice", "पैटर्न का अभ्यास")}</span>
        {[
          ["Three numbers to zero", 3],
          ["Closest pair to target", 3],
          ["Container with most water", 3],
        ].map(([n, l]) => (
          <Link to="problem" key={n as string} className="row between small rail-link">
            <span className="row g8">
              <ListChecks className="faint" style={{ width: 15, height: 15 }} />
              {n as string}
            </span>
            <Level n={l as 3} short />
          </Link>
        ))}
      </section>
      <section className="card pad col g8">
        <span className="h3 row g6">
          <Lightbulb style={{ width: 16, height: 16, color: "var(--marker-ink)" }} />
          {t("Remember", "Yaad rakho", "याद रखें")}
        </span>
        <p className="small muted">
          <Hl long>{t("Sorted + pair → two pointers.", "Sorted + pair → two pointers.", "क्रमबद्ध + जोड़ी → दो पॉइंटर।")}</Hl>{" "}
          {t("Added to your revision cards.", "Revision cards me jud gaya.", "दोहराई कार्ड में जुड़ा।")}
        </p>
        <Link to="revision" className="link small">
          {t("Open revision", "Revision kholo", "दोहराई खोलें")}
          <ArrowRight />
        </Link>
      </section>
      <section className="card pad row g10">
        <BookOpen style={{ width: 18, height: 18, color: "var(--teal)" }} />
        <span className="small grow">{t("Lesson: two pointers in 6 minutes", "Lesson: two pointers 6 min me", "पाठ: दो पॉइंटर")}</span>
        <Link to="lesson" className="btn sm">
          {t("Read", "Padho", "पढ़ें")}
        </Link>
      </section>
    </>
  );
}
