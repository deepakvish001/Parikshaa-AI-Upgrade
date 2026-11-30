import { useState } from "react";
import { Sparkles, ArrowRight, ArrowLeft, Check, Lightbulb, Bookmark, Target, ListChecks, X } from "lucide-react";
import { Link, useT } from "../lib/core";
import { useAi } from "../lib/state";
import { useVariant } from "../lib/variant";
import { useTc, useTextLang, langAttr } from "../lib/textlang";
import { Seg, PenNote, Hl, Tick } from "../ui/kit";
import { TextLangSwitch, Figure, MdTable, PICS, type PicState } from "../ui/content";
import { CHAPTERS } from "./learn";

/* ---------------- lesson (Learn launch P01: reading language, a picture on the paper mat, a Markdown table) ---------------- */

export function LessonBody() {
  const t = useT();
  const tc = useTc();
  const [tl] = useTextLang();
  const la = langAttr(tl);
  const ai = useAi();
  const [ans, setAns] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  // Mock switches: the picture's state and its enlarge dialog (VAR="pic=error" / "fig=open").
  const [pic, setPic] = useVariant("pic", "ok");
  const [fig] = useVariant("fig", "closed");
  const dining = PICS.dining;
  return (
    <div className="col g16">
      <div className="lesson-top">
        <Link to="course" className="btn sm ghost">
          <ArrowLeft />
          {t("Operating systems", "Operating systems", "ऑपरेटिंग सिस्टम")}
        </Link>
        <span className="tiny faint">{t("Chapter 3 · lesson 4 of 6", "Chapter 3 · lesson 4/6", "अध्याय 3 · पाठ 4/6")}</span>
        <span className="grow" />
        <button className={`icon-btn ${saved ? "starred" : ""}`} onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label={t("Save", "Save", "सहेजें")} data-tip={t("Save", "Save", "सहेजें")}>
          <Bookmark />
        </button>
      </div>
      <div className="read-prog">
        <i style={{ width: "46%" }} />
      </div>
      <article className="lesson margin-page">
        {/* F1 §3.8: the switch sits right of the eyebrow line; on a phone it drops under the title. */}
        <div className="ll-head">
          <span className="eyebrow ll-eye">{t("8 min read", "8 min padhai", "8 मिनट")}</span>
          <TextLangSwitch className="ll-tl" />
          <h1 className="display lesson-h ll-title" lang={la}>
            {tc("Deadlocks: the four conditions", "Deadlocks: chaar shartein")}
          </h1>
        </div>
        {/* lang on the content blocks only: the margin note, mock switch and quick-check eyebrow are UI words. */}
        <div className="col g16">
          <p className="prose lead" lang={la}>
            {tc(
              "A deadlock is when every process in a group waits for something only another process in the same group can release. Nobody moves, forever.",
              "Deadlock tab hota hai jab group ka har process kisi aisi cheez ka intezaar kare jo sirf usi group ka doosra process chhod sakta hai. Koi nahi hilta, kabhi nahi.",
            )}
          </p>
          <aside className="margin-note" style={{ top: 120, left: -4 }}>
            <PenNote>{t("asked a lot!", "bahut poocha jaata!", "बहुत पूछा जाता!")}</PenNote>
          </aside>

          {/* One convention (F3: words in the caption, not the drawing): assignment R → P solid ink, request P → R
              dashed red, so the cycle P1 → R2 → P2 → R1 → P1 is the loop you can follow with a finger. */}
          <figure className="rag" lang={la}>
            <svg
              viewBox="0 0 420 216"
              width="100%"
              style={{ maxWidth: 420 }}
              role="img"
              aria-label={tc(
                "Resource allocation graph with a cycle: R1 is held by P1, and P1 waits for R2; R2 is held by P2, and P2 waits for R1.",
                "Resource allocation graph me ek ghera: R1 P1 ke paas hai aur P1, R2 ka intezaar karta hai; R2 P2 ke paas hai aur P2, R1 ka intezaar karta hai.",
              )}
            >
              <defs>
                <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
                </marker>
                <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0L10 5L0 10z" fill="var(--red)" />
                </marker>
              </defs>
              <circle cx="80" cy="52" r="28" fill="var(--pen-soft)" stroke="var(--pen)" strokeWidth="2" />
              <text x="80" y="58" textAnchor="middle" className="dry-hand" fontSize="18" fontWeight="700">
                P1
              </text>
              <rect x="310" y="24" width="56" height="56" rx="6" fill="var(--coin-soft)" stroke="var(--coin)" strokeWidth="2" />
              <text x="338" y="58" textAnchor="middle" className="dry-hand" fontSize="18" fontWeight="700">
                R1
              </text>
              <circle cx="338" cy="164" r="28" fill="var(--pen-soft)" stroke="var(--pen)" strokeWidth="2" />
              <text x="338" y="170" textAnchor="middle" className="dry-hand" fontSize="18" fontWeight="700">
                P2
              </text>
              <rect x="52" y="136" width="56" height="56" rx="6" fill="var(--coin-soft)" stroke="var(--coin)" strokeWidth="2" />
              <text x="80" y="170" textAnchor="middle" className="dry-hand" fontSize="18" fontWeight="700">
                R2
              </text>
              {/* R1 → P1 and R2 → P2: held (solid) */}
              <path d="M308 52 L112 52" stroke="var(--ink)" strokeWidth="2" markerEnd="url(#ar)" fill="none" />
              <path d="M110 164 L306 164" stroke="var(--ink)" strokeWidth="2" markerEnd="url(#ar)" fill="none" />
              {/* P1 → R2 and P2 → R1: waits for (dashed red) */}
              <path d="M80 82 L80 132" stroke="var(--red)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr)" fill="none" />
              <path d="M338 134 L338 84" stroke="var(--red)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr)" fill="none" />
            </svg>
            <figcaption className="small muted">
              {tc(
                "Solid arrow from a resource to a process: the process holds it. Dashed red arrow from a process to a resource: it waits for it. The loop P1 → R2 → P2 → R1 → P1 is the deadlock.",
                "Resource se process tak solid teer: process ne use pakda hai. Process se resource tak laal dashed teer: wo uska intezaar karta hai. Ghera P1 → R2 → P2 → R1 → P1 hi deadlock hai.",
              )}
            </figcaption>
          </figure>

          <h2 className="h2 mt8" lang={la}>
            {tc("All four must hold at once", "Chaaron ek saath hon tabhi")}
          </h2>
          <ol className="conds" lang={la}>
            {[
              [tc("Mutual exclusion", "Mutual exclusion"), tc("A resource can be held by one process at a time.", "Ek resource ek samay me ek hi process ke paas.")],
              [tc("Hold and wait", "Hold and wait"), tc("A process holds one resource while waiting for another.", "Ek pakad kar doosre ka intezaar.")],
              [tc("No preemption", "No preemption"), tc("Nobody can take a resource away; it must be released.", "Koi chheen nahi sakta; khud chhodna hoga.")],
              [tc("Circular wait", "Circular wait"), tc("P1 waits for P2, which waits for P1: a loop.", "P1, P2 ka; P2, P1 ka intezaar: ek ghera.")],
            ].map(([h, p], i) => (
              <li key={i}>
                <span className="cond-n">{i + 1}</span>
                <div>
                  <b>{h}</b>
                  <p className="small muted">{p}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="h2 mt8" lang={la}>
            {tc("The classic picture: five at one table", "Purani misaal: ek mez par paanch log")}
          </h2>
          <p className="prose" lang={la}>
            {tc(
              "Five people share five forks; each needs the fork on both sides to eat. If all of them pick up the left fork first, every one holds one fork and waits for the next: all four conditions at once.",
              "Paanch log paanch forks baantte hain; khaane ke liye har ek ko dono taraf ka fork chahiye. Agar sab pehle baayan fork utha lein, to har ek ke paas ek fork hai aur wo agle ka intezaar karta hai: chaaron shartein ek saath.",
            )}
          </p>
          <div className="fig-wrap">
            <Figure
              key={`${pic}-${fig}`}
              src={dining.src}
              w={dining.w}
              h={dining.h}
              state={pic as PicState}
              open={fig === "open"}
              lang={la}
              onRetry={() => setPic("ok")}
              alt={tc(
                "A round table seen from above with five plates and five forks between them. Each person holds the fork on their left, and a dashed red arc shows each one waiting for the fork on the right.",
                "Upar se dikhti gol mez: paanch plate aur unke beech paanch fork. Har insaan ne baayan fork pakda hai, aur laal dashed arc dikhata hai ki har ek daayein fork ka intezaar kar raha hai.",
              )}
              caption={tc("Everyone holds the left fork and waits for the right one. Nobody eats.", "Sabke paas baayan fork, sab daayein ka intezaar. Koi nahi khaata.")}
            />
            <span className="mock-switch">
              <span className="tiny faint">{t("Mock: picture", "Mock: picture", "मॉक: चित्र")}</span>
              <Seg
                label={t("Mock: picture state", "Mock: picture ki haalat", "मॉक: चित्र की स्थिति")}
                value={pic}
                onChange={setPic}
                items={[
                  { id: "ok", label: t("Loaded", "Load hui", "लोड") },
                  { id: "loading", label: t("Loading", "Load ho rahi", "लोड हो रहा") },
                  { id: "error", label: t("Failed", "Fail", "विफल") },
                ]}
              />
            </span>
          </div>

          <h2 className="h2 mt8" lang={la}>
            {tc("Break any one condition", "Koi ek shart todo")}
          </h2>
          <div lang={la}>
            <MdTable
            label={tc("Table: how to break each condition", "Table: har shart kaise todein")}
            head={[tc("Condition", "Shart"), tc("Break it by", "Kaise todo"), tc("What it costs", "Kya keemat")]}
            rows={[
              [tc("Mutual exclusion", "Mutual exclusion"), tc("Share the resource (read-only data)", "Resource share karo (read-only data)"), tc("Rarely possible: a printer cannot be shared", "Kam hi mumkin: printer share nahi hota")],
              [tc("Hold and wait", "Hold and wait"), tc("Ask for every lock at once", "Saare locks ek saath maango"), tc("Locks held longer; less parallel work", "Locks der tak pakde; kam parallel kaam")],
              [tc("No preemption", "No preemption"), tc("Give back what you hold when a wait fails", "Intezaar fail ho to pakda hua wapas do"), tc("Work is redone", "Kaam dobara hota hai")],
              [tc("Circular wait", "Circular wait"), <>{tc("Take locks in one order, e.g. ", "Locks ek hi kram me lo, jaise ")}<code className="inl">A</code> → <code className="inl">B</code></>, tc("Cheapest; the fix interviewers expect", "Sabse sasta; interviewer yahi chahte")],
            ]}
            />
          </div>

          <div className="cheat">
            <span className="eyebrow">{t("Cheat sheet", "Cheat sheet", "सार")}</span>
            <p lang={la}>
              <Hl long>{tc("Break any one condition and the deadlock cannot happen.", "Koi ek shart todo, deadlock ho hi nahi sakta.")}</Hl>{" "}
              {tc("Ordering locks the same way everywhere breaks circular wait; it's the fix interviewers expect.", "Har jagah locks ek hi kram me lena circular wait todta hai; interviewer yahi fix chahte hain.")}
            </p>
          </div>

          <div className="try">
            <div className="row between">
              <span className="eyebrow">{t("Quick check", "Jhat-pat check", "त्वरित जाँच")}</span>
              <span className="tiny faint">1 / 3</span>
            </div>
            <b lang={la}>{tc("Two threads always lock A then B. Can they deadlock on A and B?", "Do threads hamesha pehle A phir B lock karte hain. Kya A aur B par deadlock ho sakta hai?")}</b>
            <div className="col g6">
              {[tc("Yes, always", "Haan, hamesha"), tc("No: same order means no circular wait", "Nahi: ek hi kram, circular wait nahi"), tc("Only on one CPU", "Sirf ek CPU par")].map((o, i) => (
                <button key={i} className={`option ${ans === i ? (i === 1 ? "right" : "wrong") : ans !== null && i === 1 ? "right" : ""}`} onClick={() => setAns(i)} aria-pressed={ans === i}>
                  <span className="radio" aria-hidden="true" data-on={ans === i} />
                  <span className="grow" lang={la}>
                    {o}
                  </span>
                  {ans !== null && i === 1 && <Tick size={18} />}
                  {ans === i && i !== 1 && <X className="t-red" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lesson-foot">
          <button className="btn ai" onClick={() => ai.setOpen(true)}>
            <Sparkles />
            {t("Ask Sahayak about this lesson", "Is lesson par Sahayak se poochho", "इस पाठ पर पूछें")}
          </button>
          <span className="grow" />
          <Link to="course" className="btn pri">
            {t("Next: Banker's algorithm", "Agla: Banker's algorithm", "अगला: बैंकर एल्गोरिदम")}
            <ArrowRight />
          </Link>
        </div>
      </article>
    </div>
  );
}

export function LessonRail() {
  const t = useT();
  return (
    <>
      <section className="card pad col g6 toc">
        <span className="eyebrow">{t("Chapter 3", "Chapter 3", "अध्याय 3")}</span>
        {CHAPTERS[2].lessons.map(([n, k, , s], i) => (
          <Link key={n} to="lesson" className={s === "now" ? "on" : ""}>
            <span className="num">{s === "done" ? <Check style={{ width: 11, height: 11 }} /> : i + 1}</span>
            <span className={s === "done" ? "faint" : ""}>{n}</span>
            {k === "quiz" && <ListChecks className="faint" style={{ width: 13, height: 13, marginLeft: "auto" }} />}
          </Link>
        ))}
      </section>
      <section className="card pad col g8">
        <span className="h3 row g8">
          <Lightbulb style={{ width: 16, height: 16, color: "var(--marker-ink)" }} />
          {t("Interview angle", "Interview angle", "इंटरव्यू")}
        </span>
        <p className="small muted">{t("Usually asked as: 'How would you prevent a deadlock in your code?' Answer with lock ordering.", "Aise poocha jaata: 'Apne code me deadlock kaise rokoge?' Jawab: lock ordering.", "लॉक ऑर्डरिंग से जवाब दें।")}</p>
      </section>
      <section className="card pad row g10">
        <Target style={{ width: 18, height: 18, color: "var(--pen-text)" }} />
        <span className="small grow">{t("3 problems use this idea", "3 problems me ye idea", "3 प्रश्न")}</span>
        <Link to="sheet" className="btn sm">
          {t("Practise", "Practice", "अभ्यास")}
        </Link>
      </section>
    </>
  );
}
