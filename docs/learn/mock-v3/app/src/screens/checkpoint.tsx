import { useEffect, useRef, useState } from "react";
import { Timer, Send, CircleCheck, CircleX, Circle, CircleDot, ListChecks, Lock, BookOpen, ArrowRight, Play, RotateCcw, ShieldCheck, Languages, EyeOff, Route, Flag, CodeXml, TriangleAlert } from "lucide-react";
import { Link, useT, useCountdown, hms } from "../lib/core";
import { useVariant } from "../lib/variant";
import { Badge, Meter, Seg, Modal } from "../ui/kit";
import { FocusBar } from "../ui/focus";
import { OneLangNote, GlossaryToggle, GlossaryList, Term, type GlossTerm } from "../ui/content";

/* Timed stage checkpoint (DSA-CP §8 and §16 #4, PLAN P45; P01 mock). The server owns the clock (`ends_at`), so
   closing the tab never stops it and a late submit is refused. No scoreboard: only the learner sees the result.
   A fail opens the repair path (2–3 chapters picked from the tags of the wrong answers, the learner's own unsolved
   C/D rung problems there, one editorial-seen problem again) and then a retake with the other set. Reading is never
   locked: a pass only marks the next stage "ready". Mock switches: pk43-v-cp = brief | live | pass | repair,
   cpt=warn (under 10 minutes left), cpsub=open (the submit check). */

const TOTAL = 2 * 60 * 60;

type PState = "ac" | "wa" | "open" | "new";
const PROBS: { n: string; band: number; st: PState; time?: string; tag: string }[] = [
  { n: "Even digits count", band: 800, st: "ac", time: "9 min", tag: "loops" },
  { n: "Train seats in a row", band: 800, st: "ac", time: "14 min", tag: "arrays" },
  { n: "Two-shift attendance", band: 900, st: "wa", time: "21 min", tag: "strings" },
  { n: "Balanced string split", band: 900, st: "ac", time: "11 min", tag: "strings" },
  { n: "Rotate the leaderboard", band: 900, st: "open", tag: "arrays" },
  { n: "Biggest gap after one swap", band: 1000, st: "new", tag: "sorting" },
  { n: "Lamp posts on a road", band: 1000, st: "new", tag: "prefix sums" },
];

const GLOSS: GlossTerm[] = [
  { term: "rotate", en: "move every item along; items that fall off one end come back at the other", hg: "har item ko aage khiskao; jo ek sire se girta hai wo doosre sire se wapas aata hai" },
  { term: "1-indexed", en: "positions are counted from 1", hg: "position 1 se gini jaati hai" },
  { term: "modulo", en: "the remainder after dividing (k mod n)", hg: "bhaag dene ke baad bacha hua (k mod n)" },
];

function StIcon({ st }: { st: PState }) {
  const t = useT();
  if (st === "ac")
    return (
      <span className="cp-st ac" title={t("Solved", "Solve hua", "हल")}>
        <CircleCheck aria-hidden="true" />
        <span className="sr-only">{t("Solved", "Solve hua", "हल")}</span>
      </span>
    );
  if (st === "wa")
    return (
      <span className="cp-st wa">
        <CircleX aria-hidden="true" />
        <span className="sr-only">{t("Tried, not accepted yet", "Try kiya, abhi accept nahi", "कोशिश की, अभी स्वीकार नहीं")}</span>
      </span>
    );
  if (st === "open")
    return (
      <span className="cp-st open">
        <CircleDot aria-hidden="true" />
        <span className="sr-only">{t("Open now", "Abhi khula", "अभी खुला")}</span>
      </span>
    );
  return (
    <span className="cp-st new">
      <Circle aria-hidden="true" />
      <span className="sr-only">{t("Not opened", "Khola nahi", "खोला नहीं")}</span>
    </span>
  );
}

/** The checkpoint clock: what is left, out of the total, from the server's end time. Under 10 minutes it says so in
    words and with a warning icon, not by turning red alone. */
export function CheckpointTimer({ left, total, phone }: { left: number; total: number; phone?: boolean }) {
  const t = useT();
  const warn = left < 10 * 60;
  const label = `${hms(left)} ${t("left of", "baaki, kul", "शेष, कुल")} ${hms(total)}`;
  return (
    <div className={`cp-timer ${warn ? "warn" : ""} ${phone ? "phone" : ""}`} role="timer" aria-label={label}>
      {warn ? <TriangleAlert aria-hidden="true" /> : <Timer aria-hidden="true" />}
      <b className="num" aria-hidden="true">
        {hms(left)}
      </b>
      <span className="cp-tl tiny" aria-hidden="true">
        {warn ? t("under 10 min · server clock", "10 min se kam · server ki ghadi", "10 मिनट से कम · सर्वर घड़ी") : t("left · server clock", "baaki · server ki ghadi", "शेष · सर्वर घड़ी")}
      </span>
      <span className="cp-tbar" aria-hidden="true">
        <i style={{ width: `${Math.round((left / total) * 100)}%` }} />
      </span>
    </div>
  );
}

function Brief() {
  const t = useT();
  const [, setCp] = useVariant("cp", "live");
  return (
    <section className="cp-brief card">
      <span className="eyebrow">{t("Stage 3 checkpoint · set 1 of 2", "Stage 3 checkpoint · set 1/2", "चरण 3 जाँच · सेट 1/2")}</span>
      <h1 className="h1">{t("The language driving test", "Bhasha ka driving test", "भाषा का ड्राइविंग टेस्ट")}</h1>
      <p className="muted">{t("Seven problems in English and twenty quick questions, in two hours. It shows whether S3 is really yours.", "Do ghante me English ke saat sawaal aur bees chhote sawaal. Isse pata chalta hai ki S3 sach me aapka hua ya nahi.", "दो घंटे में सात सवाल और बीस छोटे प्रश्न।")}</p>
      <div className="cp-facts">
        <div>
          <b className="num">7</b>
          <span className="small muted">{t("problems, CF 800–1000", "sawaal, CF 800–1000", "सवाल, CF 800–1000")}</span>
        </div>
        <div>
          <b className="num">20</b>
          <span className="small muted">{t("MCQs: complexity, containers, output", "MCQ: complexity, container, output", "MCQ")}</span>
        </div>
        <div>
          <b className="num">2:00:00</b>
          <span className="small muted">{t("one clock for the whole set", "poore set ki ek ghadi", "पूरे सेट की एक घड़ी")}</span>
        </div>
        <div>
          <b className="num">5 / 7</b>
          <span className="small muted">{t("problems to pass", "pass ke liye sawaal", "पास के लिए")}</span>
        </div>
      </div>
      <ul className="cp-rules">
        <li>
          <ShieldCheck aria-hidden="true" />
          <span>{t("The clock is kept by the server: closing this tab does not stop it, and a submit after the end is not counted.", "Ghadi server rakhta hai: tab band karne se nahi rukti, aur samay ke baad ka submit nahi ginta.", "घड़ी सर्वर रखता है।")}</span>
        </li>
        <li>
          <EyeOff aria-hidden="true" />
          <span>{t("Sahayak, editorials and discussions are off until you submit the set.", "Set submit hone tak Sahayak, editorial aur charcha band.", "सबमिट तक सहायक और हल बंद।")}</span>
        </li>
        <li>
          <Languages aria-hidden="true" />
          <span>{t("Statements are in English. Turn on Shabdkosh for the meaning of a word in Hinglish.", "Statements English me hain. Kisi shabd ka matlab Hinglish me chahiye to Shabdkosh chalu karo.", "प्रश्न अंग्रेज़ी में; शब्दकोश से अर्थ।")}</span>
        </li>
        <li>
          <BookOpen aria-hidden="true" />
          <span>{t("Reading is never locked. A pass marks Stage 4 ready; a miss opens a repair path, then a retake with a different set.", "Padhna kabhi band nahi. Pass par Stage 4 'taiyaar'; chooka to repair ka raasta, phir alag set ke saath retake.", "पढ़ना कभी बंद नहीं।")}</span>
        </li>
        <li>
          <Lock aria-hidden="true" />
          <span>{t("No scoreboard: only you see your result.", "Scoreboard nahi: nateeja sirf aap dekhte ho.", "स्कोरबोर्ड नहीं।")}</span>
        </li>
      </ul>
      <div className="row wrap g8">
        <button className="btn pri lg" onClick={() => setCp("live")}>
          <Play />
          {t("Start the 2-hour clock", "2 ghante ki ghadi shuru karo", "2 घंटे की घड़ी शुरू करें")}
        </button>
        <Link to="course" className="btn lg ghost">
          {t("Not now", "Abhi nahi", "अभी नहीं")}
        </Link>
      </div>
    </section>
  );
}

/** Said once (politely) when 10, 5 and 1 minutes are left: the pill turning red is not enough for a screen reader. */
function useTimeMarks(left: number) {
  const t = useT();
  const markOf = (s: number) => (s <= 60 ? 1 : s <= 5 * 60 ? 5 : s <= 10 * 60 ? 10 : 0);
  const seen = useRef(markOf(left));
  const [say, setSay] = useState("");
  useEffect(() => {
    const m = markOf(left);
    if (m && m !== seen.current) setSay(m === 1 ? t("1 minute left in the checkpoint.", "Checkpoint me 1 minute baaki.", "जाँच में 1 मिनट शेष।") : t(`${m} minutes left in the checkpoint.`, `Checkpoint me ${m} minute baaki.`, `जाँच में ${m} मिनट शेष।`));
    seen.current = m;
  }, [left, t]);
  return say;
}

const SOLVED = PROBS.filter((p) => p.st === "ac").length;
const MCQ_DONE = 12;

function Live({ left }: { left: number }) {
  const t = useT();
  const [gl, setGl] = useVariant("gloss", "off");
  const on = gl === "on";
  const solved = SOLVED;
  return (
    <div className="cp-live">
      <CheckpointTimer left={left} total={TOTAL} phone />
      <aside className="card cp-list" aria-label={t("Problems in this set", "Is set ke sawaal", "इस सेट के सवाल")}>
        <div className="cp-list-h">
          <span className="h3">{t("7 problems", "7 sawaal", "7 सवाल")}</span>
          <span className="tiny faint">
            {solved} {t("solved · pass at 5", "solve · 5 par pass", "हल · 5 पर पास")}
          </span>
        </div>
        <Meter v={(solved / 7) * 100} tone="tick" size="thin" label={t(`${solved} of 7 solved`, `7 me se ${solved} solve`, `7 में से ${solved} हल`)} />
        <ol className="cp-probs">
          {PROBS.map((p, i) => (
            <li key={p.n}>
              <button className={`cp-p ${p.st}`} aria-current={p.st === "open" ? "true" : undefined}>
                <StIcon st={p.st} />
                <span className="grow">
                  <span className="cp-pn">
                    {i + 1}. {p.n}
                  </span>
                  <span className="tiny faint">
                    CF {p.band}
                    {p.time ? ` · ${p.time}` : ""}
                    {p.st === "wa" ? ` · ${t("WA on test 6", "test 6 par WA", "टेस्ट 6 पर WA")}` : ""}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <button className="cp-p mcq">
          <ListChecks aria-hidden="true" />
          <span className="grow">
            <span className="cp-pn">{t("20 quick questions", "20 chhote sawaal", "20 छोटे प्रश्न")}</span>
            <span className="tiny faint">{t(`${MCQ_DONE} answered`, `${MCQ_DONE} ke jawab diye`, `${MCQ_DONE} उत्तर दिए`)}</span>
          </span>
        </button>
        <p className="tiny faint cp-note">
          <Lock aria-hidden="true" />
          {t("No scoreboard. Only you see this set.", "Scoreboard nahi. Ye set sirf aap dekhte ho.", "स्कोरबोर्ड नहीं।")}
        </p>
      </aside>
      {/* The statement is English by design (DSA-CP: S3 checkpoint en + Hinglish glossary), so lang="en" sits on it,
          not on the card: the eyebrow, buttons and glossary meanings are in the UI or reading language. */}
      <section className="card cp-prob">
        <div className="cp-prob-h">
          <span className="eyebrow">{t("Problem 5 of 7 · CF 900", "Sawaal 5/7 · CF 900", "सवाल 5/7 · CF 900")}</span>
          <span className="grow" />
          <OneLangNote intended />
          <GlossaryToggle on={on} setOn={(v) => setGl(v ? "on" : "off")} />
        </div>
        <p className="ln-faint cp-lang">
          <Languages aria-hidden="true" />
          {t("Checkpoint statements are in English: turn on Shabdkosh for meanings.", "Checkpoint ke statement English me hote hain: matlab ke liye Shabdkosh chalu karo.", "जाँच के प्रश्न अंग्रेज़ी में होते हैं: अर्थ के लिए शब्दकोश चालू करें।")}
        </p>
        <h2 className="h2" lang="en">
          Rotate the leaderboard
        </h2>
        {on && <GlossaryList terms={GLOSS} />}
        <div className="prose" lang="en">
          <p>
            A leaderboard lists the scores of <code className="inl">n</code> players. <Term on={on}>Rotate</Term> it to the left by <code className="inl">k</code> places and print the new order. The first score moves to the end each time.
          </p>
          <p>
            <code className="inl">k</code> can be much larger than <code className="inl">n</code>, so rotating one place at a time is too slow. In the explanation below, positions are <Term on={on}>1-indexed</Term>.
          </p>
        </div>
        <div className="ex" lang="en">
          <div className="ex-h">Example</div>
          <pre className="ex-b">
            <span className="faint">Input   </span>n = 5, k = 7, scores = 40 15 32 8 27{"\n"}
            <span className="faint">Output  </span>32 8 27 40 15{"\n"}
            <span className="faint">Why     </span>7 <Term on={on}>modulo</Term> 5 = 2: rotating by 7 is the same as by 2
          </pre>
        </div>
        <div className="ex-h" lang="en">
          Constraints
        </div>
        <ul className="cons mono" lang="en">
          <li>1 ≤ n ≤ 2 · 10⁵ · 0 ≤ k ≤ 10⁹</li>
          <li>Time 1 s · memory 256 MB</li>
        </ul>
        <div className="row wrap g8 cp-acts">
          <Link to="problem" className="btn pri">
            <CodeXml />
            {t("Open in the workspace", "Workspace me kholo", "वर्कस्पेस में खोलें")}
          </Link>
          <button className="btn">
            <Flag />
            {t("Come back later", "Baad me lautna", "बाद में लौटें")}
          </button>
          <span className="grow" />
          <span className="tiny faint">{t("Your code is saved on this device as you type.", "Code type karte hi is device par save hota hai.", "कोड टाइप करते ही इस डिवाइस पर सहेजा जाता है।")}</span>
        </div>
      </section>
    </div>
  );
}

function Result({ pass }: { pass: boolean }) {
  const t = useT();
  const [, setCp] = useVariant("cp", "live");
  const rows: [string, PState, string, number][] = pass
    ? [
        ["Even digits count", "ac", "9 min", 1],
        ["Train seats in a row", "ac", "14 min", 1],
        ["Two-shift attendance", "ac", "31 min", 3],
        ["Balanced string split", "ac", "11 min", 1],
        ["Rotate the leaderboard", "ac", "17 min", 2],
        ["Biggest gap after one swap", "ac", "12 min", 1],
        ["Lamp posts on a road", "wa", "7 min", 2],
      ]
    : [
        ["Even digits count", "ac", "9 min", 1],
        ["Train seats in a row", "ac", "14 min", 1],
        ["Two-shift attendance", "wa", "38 min", 4],
        ["Balanced string split", "ac", "11 min", 1],
        ["Rotate the leaderboard", "ac", "26 min", 3],
        ["Biggest gap after one swap", "wa", "15 min", 2],
        ["Lamp posts on a road", "new", "—", 0],
      ];
  const got = rows.filter((r) => r[1] === "ac").length;
  return (
    <div className="cp-result">
      <section className={`card cp-score ${pass ? "pass" : "repair"}`}>
        <span className="eyebrow">{t("Stage 3 checkpoint · result", "Stage 3 checkpoint · nateeja", "चरण 3 जाँच · परिणाम")}</span>
        <div className="cp-big">
          <b className="num">
            {got} / 7
          </b>
          {pass ? (
            <Badge tone="tick" icon={<CircleCheck />}>
              {t("Passed", "Pass", "पास")}
            </Badge>
          ) : (
            <Badge tone="coin" icon={<TriangleAlert />}>
              {t("Not yet · pass mark 5", "Abhi nahi · pass 5 par", "अभी नहीं · पास 5 पर")}
            </Badge>
          )}
        </div>
        <p className="muted">
          {pass
            ? t("Stage 4 is marked ready. Its lessons were open all along; now its problems come in your plan.", "Stage 4 'taiyaar' ho gaya. Uske lessons pehle se khule the; ab uske sawaal aapke plan me aayenge.", "चरण 4 तैयार।")
            : t("Nothing is locked: you can read Stage 4 now. First, a short repair on the three ideas the misses point to, then a retake with a different set.", "Kuch band nahi: Stage 4 abhi padh sakte ho. Pehle un teen ideas par chhota repair jo chhoote sawaal dikhate hain, phir alag set ke saath retake.", "कुछ बंद नहीं।")}
        </p>
        <div className="cp-facts small-facts">
          <div>
            <b className="num">{pass ? "16 / 20" : "13 / 20"}</b>
            <span className="small muted">MCQ</span>
          </div>
          <div>
            <b className="num">{pass ? "1:41:12" : "1:59:40"}</b>
            <span className="small muted">{t("time used", "samay laga", "समय लगा")}</span>
          </div>
          <div>
            <b className="num">{pass ? "11" : "12"}</b>
            <span className="small muted">{t("submissions", "submissions", "सबमिशन")}</span>
          </div>
        </div>
      </section>
      {pass ? (
        <div className="banner tick cp-next">
          <CircleCheck />
          <span className="grow">{t("Stage 4 · DSA 1: array techniques, hashing, binary search, bits and maths", "Stage 4 · DSA 1: array techniques, hashing, binary search, bits aur maths", "चरण 4 · DSA 1")}</span>
          <Link to="course" className="btn sm pri">
            {t("Open Stage 4", "Stage 4 kholo", "चरण 4 खोलें")}
            <ArrowRight />
          </Link>
        </div>
      ) : (
        <section className="card cp-repair">
          <div className="card-h">
            <Route className="ic" />
            <span className="h3">{t("Your repair path", "Aapka repair ka raasta", "आपका सुधार पथ")}</span>
            <span className="grow" />
            <span className="tiny faint">{t("picked from the tags of the problems you missed", "chhoote sawaalon ke tags se chuna", "छूटे सवालों के टैग से")}</span>
          </div>
          <div className="card-b col g12">
            {[
              [t("Strings and character counts", "Strings aur character ginti", "स्ट्रिंग"), "S2 · strings-basics", 3],
              [t("Sorting with your own order", "Apne kram se sorting", "अपने क्रम से सॉर्टिंग"), "S3 · sorting-and-comparators", 3],
              [t("Prefix sums", "Prefix sums", "प्रीफ़िक्स योग"), "S3 · prefix-sums-1d", 2],
            ].map(([n, ch, k], i) => (
              <div key={i} className="cp-ch">
                <span className="cp-ch-n">{i + 1}</span>
                <div className="grow">
                  <b>{n}</b>
                  <span className="tiny mono faint">{ch}</span>
                  <span className="small muted">
                    {t(`${k} of your unsolved C/D rung problems + 1 you solved after the editorial, again`, `${k} aapke bache (unsolved) C/D rung sawaal + 1 editorial dekh kar kiya hua, dobara`, `${k} बचे सवाल + 1 दोबारा`)}
                  </span>
                </div>
                <Link to="sheet" className="btn sm">
                  {t("Open", "Kholo", "खोलें")}
                </Link>
              </div>
            ))}
            <div className="cp-ch retake">
              <span className="cp-ch-n">
                <RotateCcw />
              </span>
              <div className="grow">
                <b>{t("Retake: set 2 of 2", "Retake: set 2/2", "पुनः प्रयास: सेट 2/2")}</b>
                <span className="small muted">{t("Seven different problems from the reserved pool: none of them appears in practice. Same clock, same pass mark.", "Reserved pool ke saat alag sawaal: koi bhi practice me nahi aata. Wahi ghadi, wahi pass mark.", "सात अलग सवाल।")}</span>
              </div>
            </div>
          </div>
          <div className="card-f">
            <button className="btn" onClick={() => setCp("brief")}>
              <RotateCcw />
              {t("Retake now", "Abhi retake", "अभी पुनः प्रयास")}
            </button>
            <Link to="sheet" className="btn pri">
              {t("Start the repair", "Repair shuru karo", "सुधार शुरू करें")}
              <ArrowRight />
            </Link>
          </div>
        </section>
      )}
      <section className="card">
        <div className="card-h">
          <span className="h3">{t("Problem by problem", "Har sawaal", "हर सवाल")}</span>
        </div>
        <div className="tbl-wrap" tabIndex={0} role="region" aria-label={t("Problem by problem", "Har sawaal", "हर सवाल")}>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t("Problem", "Sawaal", "सवाल")}</th>
                <th scope="col">{t("Result", "Nateeja", "परिणाम")}</th>
                <th scope="col" className="r">
                  {t("Time", "Samay", "समय")}
                </th>
                <th scope="col" className="r">
                  {t("Tries", "Koshish", "प्रयास")}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([n, st, tm, k]) => (
                <tr key={n}>
                  <td>{n}</td>
                  <td>
                    <span className="row g6">
                      <StIcon st={st} />
                      <span className="small">{st === "ac" ? t("Accepted", "Accepted", "स्वीकार") : st === "wa" ? t("Not accepted", "Accept nahi", "स्वीकार नहीं") : t("Not tried", "Try nahi kiya", "कोशिश नहीं")}</span>
                    </span>
                  </td>
                  <td className="r num">{tm}</td>
                  <td className="r num">{k}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/** "Submit the set?": what is still open and how much time is left, before a submit that cannot be undone. */
function SubmitCheck({ open, onClose, onSubmit, left }: { open: boolean; onClose: () => void; onSubmit: () => void; left: number }) {
  const t = useT();
  const unsolved = PROBS.length - SOLVED;
  const unanswered = 20 - MCQ_DONE;
  return (
    <Modal
      open={open}
      onClose={onClose}
      icon={
        <span className="opt-ic">
          <Send />
        </span>
      }
      title={t("Submit the set?", "Set submit karein?", "सेट जमा करें?")}
      sub={t("After this you cannot change any answer, and the result is final for this set.", "Iske baad koi jawab nahi badal sakte, aur is set ka nateeja pakka ho jaata hai.", "इसके बाद कोई उत्तर नहीं बदल सकते।")}
      footer={
        <>
          <span className="grow" />
          <button className="btn" onClick={onClose}>
            {t("Keep working", "Kaam jaari rakho", "काम जारी रखें")}
          </button>
          <button className="btn pri" onClick={onSubmit}>
            <Send />
            {t("Submit now", "Abhi submit karo", "अभी जमा करें")}
          </button>
        </>
      }
    >
      <ul className="cp-check">
        <li>
          <CircleX aria-hidden="true" />
          {t(`${unsolved} of 7 problems not accepted yet`, `7 me se ${unsolved} sawaal abhi accept nahi`, `7 में से ${unsolved} सवाल अभी स्वीकार नहीं`)}
        </li>
        <li>
          <ListChecks aria-hidden="true" />
          {t(`${unanswered} of 20 quick questions unanswered`, `20 me se ${unanswered} chhote sawaal bina jawab`, `20 में से ${unanswered} छोटे प्रश्न बिना उत्तर`)}
        </li>
        <li>
          <Timer aria-hidden="true" />
          {t(`${hms(left)} still left on the clock`, `Ghadi par abhi ${hms(left)} baaki`, `घड़ी पर अभी ${hms(left)} शेष`)}
        </li>
      </ul>
    </Modal>
  );
}

export function CheckpointScreen() {
  const t = useT();
  const [cp, setCp] = useVariant("cp", "live");
  const [cpt] = useVariant("cpt", "normal");
  const [sub, setSub] = useVariant("cpsub", "closed");
  const [left] = useCountdown(cpt === "warn" ? 9 * 60 + 12 : 72 * 60 + 40, cp === "live");
  const phase = ["brief", "live", "pass", "repair"].includes(cp) ? cp : "live";
  const say = useTimeMarks(left);
  return (
    <>
      <FocusBar
        back="course"
        title={t("Stage 3 checkpoint", "Stage 3 checkpoint", "चरण 3 जाँच")}
        sub={t("Timed · Sahayak off · no scoreboard", "Timed · Sahayak band · scoreboard nahi", "समयबद्ध · सहायक बंद")}
        center={phase === "live" ? <CheckpointTimer left={left} total={TOTAL} /> : undefined}
        right={
          phase === "live" ? (
            <button className="btn sm ink" onClick={() => setSub("open")} aria-label={t("Submit the set", "Set submit karo", "सेट जमा करें")}>
              <Send />
              <span className="hide-phone">{t("Submit the set", "Set submit karo", "सेट जमा करें")}</span>
            </button>
          ) : undefined
        }
      />
      <div className="cp">
        <div className="cp-mock">
          <span className="mock-switch">
            <span className="tiny faint">{t("Mock: step", "Mock: kadam", "मॉक: चरण")}</span>
            <Seg
              label={t("Mock: checkpoint step", "Mock: checkpoint ka kadam", "मॉक: जाँच का चरण")}
              value={phase}
              onChange={setCp}
              items={[
                { id: "brief", label: t("Rules", "Niyam", "नियम") },
                { id: "live", label: t("Live", "Live", "लाइव") },
                { id: "pass", label: t("Passed", "Pass", "पास") },
                { id: "repair", label: t("Repair", "Repair", "सुधार") },
              ]}
            />
          </span>
        </div>
        {phase === "brief" && <Brief />}
        {phase === "live" && <Live left={left} />}
        {phase === "pass" && <Result pass />}
        {phase === "repair" && <Result pass={false} />}
      </div>
      <div className="sr-only" aria-live="polite">
        {phase === "live" ? say : ""}
      </div>
      <SubmitCheck
        open={phase === "live" && sub === "open"}
        left={left}
        onClose={() => setSub("closed")}
        onSubmit={() => {
          setSub("closed");
          setCp("pass");
        }}
      />
    </>
  );
}
