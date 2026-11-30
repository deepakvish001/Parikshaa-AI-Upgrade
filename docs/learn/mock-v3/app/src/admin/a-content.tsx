import { useState, type ReactElement } from "react";
import {
  Plus,
  Upload,
  Send,
  Archive,
  ListPlus,
  Eye,
  Copy,
  Trash2,
  Sparkles,
  CircleCheck,
  CircleX,
  RotateCw,
  History,
  GripVertical,
  Type,
  CodeXml,
  Image,
  MessageSquareQuote,
  ListChecks,
  Heading,
  Link2,
  Pause,
  Square,
  Building2,
  ShieldCheck,
  ExternalLink,
  TriangleAlert,
  Lock,
  Save,
  FileText,
  Factory,
  Network,
  Clock,
  Play,
} from "lucide-react";
import {
  RefreshCw,
  EyeOff,
  Download,
  FileJson,
  ImageUp,
  Ban,
  Search,
  Info,
  KeyRound,
  Undo2,
  Stamp,
  Monitor,
  Smartphone,
  PenLine,
  Languages,
  ClipboardCheck,
  GitCompare,
  Activity,
  Check,
  X,
} from "lucide-react";
import { Link, navigate, useT, useToast } from "../lib/core";
import { useVariant } from "../lib/variant";
import { langAttr, type TextLang } from "../lib/textlang";
import { DOCS, type CodeLang } from "../lib/dryrun-docs";
import { Badge, Level, Tabs, Code, Card, Toggle, Drawer, Meter, Seg, Empty, Skel } from "../ui/kit";
import { DryRun, DryStage } from "../ui/dryrun";
import { PICS } from "../ui/content";
import { AdmHead, Gate, Toolbar, Pager, RowMenu, Status, useSelection, FourEyes, useFirstLoad, SkelRows, BulkBar, ReasonDialog, useTotp } from "./akit";

/* ---------------- problems list ---------------- */

const PROBS = [
  { id: "P-2231", n: "Valid brackets", st: "review", k: "DSA", lv: 2, ac: 58, rep: 1, help: 91, v: 3, upd: "10:02", ai: false },
  { id: "P-2230", n: "Pair with target sum", st: "live", k: "DSA", lv: 2, ac: 61, rep: 0, help: 94, v: 5, upd: "Yesterday", ai: false },
  { id: "P-2229", n: "Bus stop queue", st: "live", k: "DSA", lv: 3, ac: 37, rep: 2, help: 88, v: 2, upd: "18 Oct", ai: true },
  { id: "P-2228", n: "Top 3 per branch without an offer", st: "live", k: "SQL", lv: 3, ac: 44, rep: 0, help: 90, v: 1, upd: "17 Oct", ai: false },
  { id: "P-2227", n: "Tree of lamps", st: "draft", k: "CP", lv: 5, ac: 0, rep: 0, help: 0, v: 1, upd: "16 Oct", ai: true },
  { id: "P-2226", n: "Rotting oranges", st: "live", k: "DSA", lv: 3, ac: 49, rep: 5, help: 79, v: 4, upd: "15 Oct", ai: false },
  { id: "P-1990", n: "Pair sum (old)", st: "bad", k: "DSA", lv: 2, ac: 55, rep: 0, help: 70, v: 2, upd: "2 Sep", ai: false },
];
const ST: Record<string, ["live" | "review" | "draft" | "bad", string]> = { live: ["live", "Live"], review: ["review", "In review"], draft: ["draft", "Draft"], bad: ["bad", "Retired"] };

export function AdmProblems() {
  const t = useT();
  const toast = useToast();
  const s = useSelection(PROBS.map((p) => p.id));
  const [del, setDel] = useState(false);
  const loading = useFirstLoad();
  return (
    <div className="col g16">
      <AdmHead
        title={t("Problems", "Problems", "प्रश्न")}
        sub={t("4,982 problems · 4,611 live · 64 in review", "4,982 problems · 4,611 live · 64 review me", "4,982 प्रश्न")}
        actions={
          <>
            <Gate mod="content" className="btn">
              <Upload />
              {t("Import package", "Package import", "पैकेज आयात")}
            </Gate>
            <Gate mod="content" className="btn pri" onClick={() => navigate("adm-problem")}>
              <Plus />
              {t("New problem", "Naya problem", "नया प्रश्न")}
            </Gate>
          </>
        }
      />
      <section className="card">
        <Toolbar
          placeholder={t("Search by title, ID, pattern", "Title, ID, pattern se khojo", "खोजें")}
          filters={[{ label: t("Status: live", "Status: live", "स्थिति: लाइव") }, { label: "DSA", on: true }, { label: t("Level", "Level", "स्तर") }, { label: t("Has reports", "Reports wale", "रिपोर्ट") }, { label: t("AI-drafted", "AI-drafted", "एआई मसौदा") }]}
          right={
            <Seg
              value="table"
              onChange={() => {}}
              items={[
                { id: "table", label: t("Table", "Table", "तालिका") },
                { id: "board", label: t("Board", "Board", "बोर्ड") },
              ]}
            />
          }
        />
        {s.count > 0 && (
          <div style={{ padding: "8px 12px" }}>
            <div className="bulkbar">
              <b>
                {s.count} {t("selected", "chune", "चयनित")}
              </b>
              <span className="grow" />
              <button className="btn" onClick={() => toast(t("Sent to review", "Review me bheja", "समीक्षा में भेजा"))}>
                <Send />
                {t("Send to review", "Review bhejo", "समीक्षा")}
              </button>
              <button className="btn">
                <ListPlus />
                {t("Add to sheet", "Sheet me jodo", "शीट में")}
              </button>
              <button className="btn" onClick={() => setDel(true)}>
                <Archive />
                {t("Retire", "Retire", "हटाएँ")}
              </button>
              <button className="icon-btn sm" style={{ color: "inherit" }} onClick={s.clear} aria-label="Clear selection">
                ✕
              </button>
            </div>
          </div>
        )}
        <div className="tbl-wrap" tabIndex={0}>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 36 }}>
                  <span onClick={s.toggleAll}>{s.box("__all")}</span>
                </th>
                <th>{t("Problem", "Problem", "प्रश्न")}</th>
                <th>{t("Status", "Status", "स्थिति")}</th>
                <th>{t("Kind", "Kind", "प्रकार")}</th>
                <th>{t("Level", "Level", "स्तर")}</th>
                <th className="r">AC %</th>
                <th className="r">{t("Helped?", "Kaam aaya?", "उपयोगी?")}</th>
                <th className="r">{t("Reports", "Reports", "रिपोर्ट")}</th>
                <th className="r">Ver</th>
                <th>{t("Updated", "Updated", "अद्यतन")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <SkelRows cols={11} rows={7} />
              ) : (
                PROBS.map((p) => (
                  <tr key={p.id} aria-selected={!!s.sel[p.id]}>
                    <td>{s.box(p.id)}</td>
                    <td>
                      <Link to="adm-problem" className="p-link">
                        {p.n}
                      </Link>
                      <span className="tiny mono faint" style={{ display: "block" }}>
                        {p.id} {p.ai && <Badge tone="ai" sq>AI draft</Badge>}
                      </span>
                    </td>
                    <td>
                      <Status s={ST[p.st][0]}>{ST[p.st][1]}</Status>
                    </td>
                    <td>{p.k}</td>
                    <td>
                      <Level n={p.lv as 2} short />
                    </td>
                    <td className="r num">{p.ac ? `${p.ac}%` : "—"}</td>
                    <td className={`r num ${p.help && p.help < 80 ? "t-red" : ""}`}>{p.help ? `${p.help}%` : "—"}</td>
                    <td className={`r num ${p.rep > 2 ? "t-red" : ""}`}>{p.rep}</td>
                    <td className="r num">v{p.v}</td>
                    <td className="faint small">{p.upd}</td>
                    <td>
                      <RowMenu
                        items={[
                          { label: t("Open editor", "Editor kholo", "संपादक"), icon: <FileText />, onClick: () => navigate("adm-problem") },
                          { label: t("View as learner", "Learner ki tarah", "शिक्षार्थी दृश्य"), icon: <Eye />, onClick: () => navigate("problem") },
                          { label: t("Duplicate", "Copy banao", "प्रतिलिपि"), icon: <Copy /> },
                          { label: t("Delete (needs approval)", "Delete (approval chahiye)", "हटाएँ (मंज़ूरी)"), icon: <Trash2 />, danger: true, onClick: () => setDel(true) },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <Pager total="4,982" shown="1–7" />
      </section>
      <FourEyes open={del} onClose={() => setDel(false)} title={t("Delete or retire content", "Content delete ya retire", "सामग्री हटाएँ")} what="P-1990 · Pair sum (old) · 2 versions · 1,240 submissions keep their history" />
    </div>
  );
}

/* ---------------- problem editor ---------------- */

const CHECKS: [string, boolean, string][] = [
  ["Reference solution (4 languages)", true, "31/31 tests · max 0.41 s"],
  ["Wrong solutions fail as expected", true, "overflow → WA on 23, O(n²) → TLE on 17"],
  ["Validator accepts every test", true, "31/31"],
  ["Second model solves independently", true, "matches on all tests"],
  ["Duplicate check", true, "nearest: P-1201 at 0.18"],
  ["Style critic", false, "2 notes: long sentence in para 2; missing 'why' for sample 2"],
  ["Hinglish version", false, "not written yet"],
];

export function AdmProblemEditor() {
  const t = useT();
  const toast = useToast();
  const [tab, setTab] = useState("statement");
  const failing = CHECKS.filter((c) => !c[1]).length;
  return (
    <div className="col g16">
      <div className="ed-head">
        <div className="grow" style={{ minWidth: 0 }}>
          <span className="tiny mono faint">P-2231 · v3 draft · {t("autosaved 10:02", "autosave 10:02", "स्वतः सहेजा 10:02")}</span>
          <h1 className="h2" style={{ fontSize: 22 }}>
            Valid brackets
          </h1>
          <div className="row g6 mt4">
            <Status s="review">{t("In review", "Review me", "समीक्षा में")}</Status>
            <Level n={2} short />
            <Badge>Stack</Badge>
            <Badge>{t("Free", "Free", "फ़्री")}</Badge>
          </div>
        </div>
        <div className="row wrap g8">
          <Link to="problem" className="btn">
            <Eye />
            {t("Preview as learner", "Learner preview", "पूर्वावलोकन")}
          </Link>
          <Gate mod="content" className="btn">
            <Save />
            {t("Save", "Save", "सहेजें")}
          </Gate>
          <button className="btn pri" disabled data-tip={t(`${failing} checks failing · review pending`, `${failing} checks fail · review baaki`, "जाँच विफल")}>
            <Lock />
            {t("Publish", "Publish", "प्रकाशित")}
            <span className="sr-only">. {t(`${failing} checks failing · review pending`, `${failing} checks fail · review baaki`, "जाँच विफल")}</span>
          </button>
        </div>
      </div>
      <div className="banner red">
        <TriangleAlert />
        <span className="small grow">{t(`Publish opens when every check is green and a reviewer approves. ${failing} checks still need work.`, `Publish tab khulega jab saare checks hare hon aur reviewer approve kare. ${failing} checks baaki.`, "सभी जाँच हरी होने पर।")}</span>
        <button className="link small" onClick={() => setTab("checks")}>
          {t("See checks", "Checks dekho", "जाँच देखें")}
        </button>
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "statement", label: t("Statement", "Statement", "कथन") },
          { id: "package", label: t("Tests", "Tests", "टेस्ट"), count: 31 },
          { id: "solutions", label: t("Solutions", "Solutions", "हल"), count: 7 },
          { id: "editorial", label: t("Editorial", "Editorial", "संपादकीय") },
          { id: "visuals", label: t("Visuals", "Visuals", "दृश्य") },
          { id: "meta", label: t("Metadata", "Metadata", "मेटाडेटा") },
          { id: "checks", label: t("Checks", "Checks", "जाँच"), count: `${CHECKS.length - failing}/${CHECKS.length}` },
          { id: "history", label: t("History", "History", "इतिहास") },
        ]}
      />
      {tab === "statement" && (
        <div className="split-ed">
          <section className="card">
            <div className="card-h">
              <span className="h3">Markdown</span>
              <Seg value="en" onChange={() => {}} items={[{ id: "en", label: "EN" }, { id: "hg", label: "HG" }, { id: "hi", label: "हि" }]} />
            </div>
            <textarea
              className="md-ed mono"
              aria-label="Markdown"
              defaultValue={`Given a string made of the characters ()[]{}, print true if every opening bracket is closed by the same type of bracket in the right order, else false.\n\nAn empty string counts as valid.\n\n## Constraints\n- 0 ≤ |s| ≤ 10^5\n\n## Example 1\nInput: ([]{})\nOutput: true`}
            />
          </section>
          <section className="card">
            <div className="card-h">
              <Eye className="ic" />
              <span className="h3">{t("Live preview", "Live preview", "लाइव पूर्वावलोकन")}</span>
            </div>
            <div className="card-b col g10">
              <h2 className="display" style={{ fontSize: 24 }}>
                Valid brackets
              </h2>
              <p className="prose small">Given a string made of the characters ()[]{"{}"}, print true if every opening bracket is closed by the same type of bracket in the right order, else false.</p>
              <p className="prose small">An empty string counts as valid.</p>
              <pre className="ex-b">{"Input   ([]{})\nOutput  true"}</pre>
            </div>
          </section>
        </div>
      )}
      {tab === "package" && (
        <section className="card">
          <Toolbar
            placeholder={t("Filter tests", "Tests filter", "टेस्ट")}
            right={
              <>
                <Gate mod="content" className="btn sm">
                  <Upload />
                  ZIP
                </Gate>
                <Gate mod="content" className="btn sm pri" onClick={() => toast(t("Regenerating 24 tests from generators", "Generators se 24 tests dobara", "टेस्ट फिर से"))}>
                  <RotateCw />
                  {t("Regenerate", "Dobara banao", "पुनः बनाएँ")}
                </Gate>
              </>
            }
          />
          <div className="tbl-wrap" tabIndex={0}>
            <table className="tbl dense">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t("Type", "Type", "प्रकार")}</th>
                  <th>{t("Size", "Size", "आकार")}</th>
                  <th>{t("Source", "Source", "स्रोत")}</th>
                  <th>{t("Reference", "Reference", "संदर्भ")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [1, "Sample", "6 chars", "hand", "0.00 s"],
                  [2, "Sample", "4 chars", "hand", "0.00 s"],
                  [3, "Edge", "empty", "hand", "0.00 s"],
                  [17, "Hidden", "100,000 chars", "gen_random(seed=17)", "0.03 s"],
                  [23, "Hidden", "99,999 '('", "gen_unbalanced()", "0.02 s"],
                  [31, "Hidden", "100,000 nested", "gen_deep()", "0.41 s"],
                ].map(([a, b, c, d, e]) => (
                  <tr key={a as number}>
                    <td className="num">{a}</td>
                    <td>
                      <Badge tone={b === "Sample" ? "pen" : b === "Edge" ? "coin" : ""}>{b}</Badge>
                    </td>
                    <td className="mono tiny">{c}</td>
                    <td className="mono tiny">{d}</td>
                    <td className="num t-tick">{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-f tiny faint">{t("Checker: exact match (tokens) · limits 1 s / 256 MB, Python ×3", "Checker: exact (tokens) · limits 1 s / 256 MB, Python ×3", "चेकर")}</div>
        </section>
      )}
      {tab === "solutions" && (
        <div className="grid c2">
          {[
            ["Reference · C++", "AC", "31/31"],
            ["Reference · Python", "AC", "31/31"],
            ["Wrong · forgets empty stack", "WA expected", "WA on 3 ✓"],
            ["Wrong · counts only", "WA expected", "WA on 2 ✓"],
          ].map(([n, e, r]) => (
            <section key={n} className="card pad col g8">
              <div className="row between">
                <b className="small">{n}</b>
                <Badge tone={e === "AC" ? "tick" : "red"}>{e}</Badge>
              </div>
              <Code code={"stack<char> st;\nfor (char c : s) { /* … */ }"} nonum />
              <span className="tiny t-tick">{r}</span>
            </section>
          ))}
        </div>
      )}
      {tab === "checks" && (
        <section className="card">
          <div className="list">
            {CHECKS.map(([n, ok, d]) => (
              <div key={n} className="li">
                {ok ? <CircleCheck style={{ width: 20, height: 20, color: "var(--tick)" }} /> : <CircleX style={{ width: 20, height: 20, color: "var(--red-text)" }} />}
                <span className="grow">
                  <b className="small">{n}</b>
                  <span className="tiny faint" style={{ display: "block" }}>
                    {d}
                  </span>
                </span>
                {!ok && (
                  <Gate mod="content" className="btn sm">
                    <RotateCw />
                    {t("Run again", "Dobara chalao", "फिर चलाएँ")}
                  </Gate>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {tab === "history" && (
        <section className="card">
          <div className="list">
            {[
              ["v3", "Kunal (Editor)", "draft · +2 tests, statement edited", "today 10:02"],
              ["v2", "Ananya (Reviewer)", "published", "12 Sep"],
              ["v1", "Factory batch 6", "drafted by AI, reviewed", "2 Sep"],
            ].map(([v, who, what, when]) => (
              <div key={v} className="li">
                <span className="ic-box">
                  <History />
                </span>
                <span className="grow small">
                  <b>{v}</b> · {who} · <span className="muted">{what}</span>
                </span>
                <span className="tiny faint">{when}</span>
                <button className="btn sm">{t("Diff", "Diff", "अंतर")}</button>
                {v !== "v3" && (
                  <Gate mod="content" need="full" className="btn sm">
                    {t("Roll back", "Wapas lo", "वापस")}
                  </Gate>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {tab === "meta" && (
        <section className="card pad">
          <div className="grid c2">
            {[
              [t("Patterns", "Patterns", "पैटर्न"), "Stack, Matching"],
              [t("Rating / level", "Rating / level", "रेटिंग"), "1100 · L1"],
              [t("Sheet", "Sheet", "शीट"), "DSA sheet · Step 8"],
              [t("Access", "Access", "पहुँच"), "Free"],
              [t("Companies (with source)", "Companies (source ke saath)", "कंपनियाँ"), "Nimbu Labs · 3 verified experiences"],
              [t("Prerequisites", "Prerequisites", "पूर्वापेक्षा"), "Stack: the LIFO idea"],
            ].map(([k, v]) => (
              <div key={k} className="field">
                <label>{k}</label>
                <input aria-label={k} className="input" defaultValue={v} />
              </div>
            ))}
          </div>
        </section>
      )}
      {tab === "editorial" && (
        <div className="split-ed">
          <section className="card">
            <div className="card-h">
              <span className="h3">{t("Outline", "Outline", "रूपरेखा")}</span>
              <Seg value="hg" onChange={() => {}} items={[{ id: "en", label: "EN ✓" }, { id: "hg", label: "HG ✓" }, { id: "hi", label: "हि …" }]} />
            </div>
            <div className="list">
              {[
                [t("1 · The idea in one line", "1 · Ek line me idea", "1 · एक पंक्ति"), "live", t("done", "ho gaya", "पूरा")],
                [t("2 · Three ways, slow to fast", "2 · Teen tareeke", "2 · तीन तरीके"), "live", "O(n²) · O(n log n) · O(n)"],
                [t("3 · Watch it run", "3 · Chalta dekho", "3 · चलता देखो"), "live", t("6 frames · match the code", "6 frames · code se mel", "6 फ़्रेम")],
                [t("4 · Code", "4 · Code", "4 · कोड"), "review", "C++ ✓ · Java ✓ · Python …"],
                [t("5 · Where people slip", "5 · Log kahan phisalte", "5 · कहाँ फिसलते"), "draft", t("from 1,204 wrong answers", "1,204 galat jawabon se", "गलत जवाबों से")],
              ].map(([n, st, d], i) => (
                <button key={n} className={`li ${i === 4 ? "on" : ""}`}>
                  <span className="grow">
                    <b className="small">{n}</b>
                    <span className="tiny faint" style={{ display: "block" }}>
                      {d}
                    </span>
                  </span>
                  <Status s={st as "live"}>{st === "live" ? "OK" : st === "review" ? t("Review", "Review", "समीक्षा") : t("Draft", "Draft", "मसौदा")}</Status>
                </button>
              ))}
            </div>
            <textarea
              className="md-ed mono"
              aria-label={t("Lesson block", "Lesson block", "पाठ खंड")}
              style={{ minHeight: 200 }}
              defaultValue={`## Where people slip\n- Pushing ")" when the stack is empty: check before pop.\n- Returning true when the stack still has "(" left at the end.\n- Using one counter for all three bracket types: "([)]" passes, but is wrong.`}
            />
          </section>
          <section className="card">
            <div className="card-h">
              <Eye className="ic" />
              <span className="h3">{t("Learner preview", "Learner preview", "शिक्षार्थी दृश्य")}</span>
              <Link to="editorial" className="link small">
                {t("Open full page", "Poora page", "पूरा पेज")}
              </Link>
            </div>
            <div className="card-b col g10">
              <h2 className="display" style={{ fontSize: 22 }}>
                {t("Where people slip", "Log kahan phisalte hain", "लोग कहाँ फिसलते हैं")}
              </h2>
              {[
                ["41%", t("pop on an empty stack", "khaali stack par pop", "खाली स्टैक पर pop")],
                ["33%", t("forget the leftover '(' at the end", "aakhir me bacha '(' bhool jaate", "बचा '(' भूलना")],
                ["19%", t("one counter for all types", "sab types ke liye ek counter", "एक काउंटर")],
              ].map(([p, l]) => (
                <div key={l} className="row g10 small">
                  <b className="num t-red" style={{ width: 40 }}>
                    {p}
                  </b>
                  <span className="grow">{l}</span>
                </div>
              ))}
              <span className="tiny faint">{t("Numbers come from real wrong submissions on this problem (sample).", "Number is problem ke asli galat submissions se (sample).", "नमूना आँकड़े।")}</span>
            </div>
          </section>
        </div>
      )}
      {tab === "visuals" && (
        <div className="split-ed">
          <section className="card">
            <div className="card-h">
              <span className="h3">{t("Visual spec", "Visual spec", "दृश्य स्पेक")}</span>
              <Badge tone="tick" icon={<CircleCheck />}>
                {t("6/6 frames match the code", "6/6 frames code se milte", "6/6 फ़्रेम मेल")}
              </Badge>
            </div>
            <textarea
              className="md-ed mono"
              aria-label={t("Visual spec", "Visual spec", "दृश्य स्पेक")}
              defaultValue={`{\n  "kind": "stack",\n  "input": "([]{})",\n  "frames": [\n    { "read": "(", "stack": ["("], "say": "open: push" },\n    { "read": "[", "stack": ["(", "["], "say": "open: push" },\n    { "read": "]", "stack": ["("], "say": "matches top: pop" },\n    { "read": "{", "stack": ["(", "{"], "say": "open: push" },\n    { "read": "}", "stack": ["("], "say": "matches top: pop" },\n    { "read": ")", "stack": [], "say": "matches top: pop" }\n  ],\n  "end": "stack empty → true"\n}`}
            />
          </section>
          <section className="card">
            <div className="card-h">
              <Eye className="ic" />
              <span className="h3">{t("Frames", "Frames", "फ़्रेम")}</span>
              <Gate mod="content" className="btn sm" onClick={() => toast(t("Frames rebuilt from the reference solution", "Reference solution se frames dobara bane", "फ़्रेम दोबारा बने"))}>
                <RotateCw />
                {t("Rebuild from code", "Code se dobara", "कोड से दोबारा")}
              </Gate>
            </div>
            <div className="card-b">
              <div className="frames">
                {[
                  ["(", ["("], "open: push"],
                  ["[", ["(", "["], "open: push"],
                  ["]", ["("], "matches top: pop"],
                  ["{", ["(", "{"], "open: push"],
                  ["}", ["("], "matches top: pop"],
                  [")", [], "matches top: pop"],
                ].map(([r, st, say], i) => (
                  <div key={i} className="frame">
                    <span className="tiny faint">
                      {t("Frame", "Frame", "फ़्रेम")} {i + 1} · {t("read", "padha", "पढ़ा")} <b className="mono">{r as string}</b>
                    </span>
                    <div className="fr-stack">
                      {(st as string[]).length === 0 ? <span className="tiny faint">{t("empty", "khaali", "खाली")}</span> : (st as string[]).map((c, k) => <span key={k}>{c}</span>)}
                    </div>
                    <span className="tiny">{say as string}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

/* ---------------- aptitude & quiz ---------------- */

const APT_ITEMS: [string, string, string, 1 | 2 | 3 | 4 | 5, string, number, string][] = [
  ["+20% then −20%: net change?", "Quant", "Percentages", 2, "40 s", 46, "live"],
  ["A 12 days, B 18 days, together 4 days…", "Quant", "Time & work", 3, "60 s", 63, "live"],
  ["Train crosses a pole in 9 s…", "Quant", "Speed & distance", 2, "45 s", 38, "review"],
  ["Seating: 6 people, 2 rows…", "Logical", "Seating", 4, "120 s", 71, "live"],
  ["Code: if TRAIN is VSDLQ, how is PLANE…", "Logical", "Coding-decoding", 2, "40 s", 29, "live"],
  ["Find the odd one: 3, 8, 15, 24, 34", "Logical", "Series", 2, "30 s", 52, "draft"],
  ["Choose the word closest to 'candid'", "Verbal", "Vocabulary", 1, "20 s", 18, "live"],
  ["Para jumble: 5 sentences on monsoon", "Verbal", "Para jumbles", 3, "90 s", 66, "review"],
];

export function AdmAptitude() {
  const t = useT();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("items");
  const [pick, setPick] = useState(0);
  const sel = useSelection(APT_ITEMS.map((x) => x[0]));
  const [sections, setSections] = useState([
    { n: "Quantitative", q: 20, m: 25, plus: 1, minus: 0.25 },
    { n: "Logical", q: 20, m: 25, plus: 1, minus: 0.25 },
    { n: "Verbal", q: 20, m: 20, plus: 1, minus: 0 },
  ]);
  const totQ = sections.reduce((a, b) => a + b.q, 0);
  const totM = sections.reduce((a, b) => a + b.m, 0);
  return (
    <div className="col g16">
      <AdmHead
        title={t("Aptitude & quiz", "Aptitude aur quiz", "एप्टीट्यूड")}
        sub={t("12,480 items · 38 practice sets · 50 mock patterns", "12,480 items · 38 sets · 50 mock patterns", "12,480 आइटम")}
        actions={
          <>
            <Gate mod="content" className="btn">
              <Upload />
              {t("Import CSV", "CSV import", "CSV आयात")}
            </Gate>
            <Gate mod="content" className="btn pri" onClick={() => setOpen(true)}>
              <Plus />
              {t("New item", "Naya item", "नया आइटम")}
            </Gate>
          </>
        }
      />
      <div className="stat-strip" style={{ ["--n" as string]: 4 }}>
        {[
          [t("Live items", "Live items", "लाइव"), "11,902", ""],
          [t("In review", "Review me", "समीक्षा"), "214", t("SLA 48 h", "SLA 48 h", "48 घंटे")],
          [t("Wrong rate above 60%", "60% se zyada galat", "60%+ गलत"), "38", t("check the key first", "pehle key jaancho", "कुंजी जाँचें")],
          [t("Reports: 'answer is wrong'", "Report: 'jawab galat'", "रिपोर्ट"), "5", t("2 confirmed", "2 sahi nikle", "2 पुष्ट")],
        ].map(([k, v, d]) => (
          <div key={k} className="stat">
            <span className="k">{k}</span>
            <span className="v">{v}</span>
            {d && <span className="d">{d}</span>}
          </div>
        ))}
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "items", label: t("Items", "Items", "आइटम") },
          { id: "sets", label: t("Practice sets", "Practice sets", "अभ्यास सेट"), count: 38 },
          { id: "mocks", label: t("Mock patterns", "Mock patterns", "मॉक पैटर्न"), count: 50 },
          { id: "reports", label: t("Reports", "Reports", "रिपोर्ट"), count: 5 },
        ]}
      />
      {tab === "items" && (
        <div className="grid c3">
          <section className="card" style={{ gridColumn: "span 2" }}>
            <Toolbar
              placeholder={t("Search items", "Items khojo", "खोजें")}
              filters={[{ label: "Quant", on: true }, { label: "Logical" }, { label: "Verbal" }, { label: t("Wrong rate > 60%", "Galat > 60%", "गलत > 60%") }, { label: t("AI drafted", "AI drafted", "एआई") }]}
            />
            {sel.count > 0 && (
              <div className="bulkbar">
                <b className="small">
                  {sel.count} {t("selected", "chune", "चुने")}
                </b>
                <Gate mod="content" className="btn sm">
                  <Send />
                  {t("Send to review", "Review bhejo", "समीक्षा")}
                </Gate>
                <Gate mod="content" className="btn sm">
                  {t("Change topic", "Topic badlo", "विषय बदलें")}
                </Gate>
                <Gate mod="content" need="full" className="btn sm dang">
                  <Archive />
                  {t("Retire", "Retire", "हटाएँ")}
                </Gate>
                <span className="grow" />
                <button className="btn sm ghost" onClick={sel.clear}>
                  {t("Clear", "Hatao", "साफ़")}
                </button>
              </div>
            )}
            <div className="tbl-wrap" tabIndex={0}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th style={{ width: 36 }} />
                    <th>{t("Item", "Item", "आइटम")}</th>
                    <th>{t("Topic", "Topic", "विषय")}</th>
                    <th>{t("Level", "Level", "स्तर")}</th>
                    <th className="r">{t("Target", "Target", "लक्ष्य")}</th>
                    <th className="r">{t("Wrong", "Galat", "गलत")}</th>
                    <th>{t("Status", "Status", "स्थिति")}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {APT_ITEMS.map(([q, sec, tp, lv, tg, w, st], i) => (
                    <tr key={q} aria-selected={pick === i} onClick={() => setPick(i)} style={{ cursor: "pointer" }}>
                      <td onClick={(e) => e.stopPropagation()}>{sel.box(q)}</td>
                      <td className="small">{q}</td>
                      <td>
                        <span className="col">
                          <span className="small">{tp}</span>
                          <span className="tiny faint">{sec}</span>
                        </span>
                      </td>
                      <td>
                        <Level n={lv} short />
                      </td>
                      <td className="r num">{tg}</td>
                      <td className={`r num ${w > 60 ? "t-red" : ""}`}>{w}%</td>
                      <td>
                        <Status s={st === "live" ? "live" : st === "draft" ? "draft" : "review"}>{st === "live" ? "Live" : st === "draft" ? "Draft" : "In review"}</Status>
                      </td>
                      <td onClick={(e) => e.stopPropagation()}>
                        <RowMenu items={[{ label: t("Edit", "Badlo", "संपादित"), onClick: () => setOpen(true) }, { label: t("Duplicate", "Copy", "कॉपी"), icon: <Copy /> }, { label: t("Retire", "Retire", "हटाएँ"), icon: <Archive />, danger: true }]} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pager total="12,480" shown="1–8" />
          </section>
          <div className="col g12">
            <Card title={t("Option analysis", "Option analysis", "विकल्प विश्लेषण")} icon={<ListChecks className="ic" />}>
              <div className="col g10">
                <span className="small">{APT_ITEMS[pick][0]}</span>
                {[
                  ["A · +4%", 9],
                  ["B · −4% ✓", 54],
                  ["C · no change", 31],
                  ["D · −2%", 6],
                ].map(([o, p]) => (
                  <div key={o as string} className="col g4">
                    <div className="row between small">
                      <span>{o}</span>
                      <b className="num">{p}%</b>
                    </div>
                    <Meter v={p as number} tone={(o as string).includes("✓") ? "tick" : (p as number) > 25 ? "red" : "pen"} />
                  </div>
                ))}
                <p className="tiny faint">{t("'No change' is the trap: the shortcut card is shown after a wrong pick.", "'No change' jaal hai: galat chunne par shortcut card dikhta hai.", "जाल।")}</p>
              </div>
            </Card>
            <Card title={t("Time against target", "Target ke muqable samay", "समय बनाम लक्ष्य")} icon={<Clock className="ic" />}>
              <div className="col g8 small">
                <div className="row between">
                  <span className="muted">{t("Median", "Median", "माध्यिका")}</span>
                  <b className="num">52 s</b>
                </div>
                <div className="row between">
                  <span className="muted">{t("Within target", "Target ke andar", "लक्ष्य के भीतर")}</span>
                  <b className="num">38%</b>
                </div>
                <Meter v={38} tone="coin" />
                <span className="tiny faint">{t("Most learners who are slow also pick C. The method card fixes both.", "Dheeme learners zyada tar C chunte hain. Tareeka card dono theek karta hai.", "धीमे छात्र C चुनते हैं।")}</span>
              </div>
            </Card>
          </div>
        </div>
      )}
      {tab === "sets" && (
        <section className="card">
          <Toolbar placeholder={t("Search sets", "Sets khojo", "सेट खोजें")} filters={[{ label: "Quant" }, { label: "Logical" }, { label: "Verbal" }]} right={<Gate mod="content" className="btn sm pri"><Plus />{t("New set", "Naya set", "नया सेट")}</Gate>} />
          <div className="tbl-wrap" tabIndex={0}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t("Set", "Set", "सेट")}</th>
                  <th>{t("Topic", "Topic", "विषय")}</th>
                  <th className="r">{t("Items", "Items", "आइटम")}</th>
                  <th className="r">{t("Avg score", "Avg score", "औसत")}</th>
                  <th className="r">{t("Learners", "Learners", "शिक्षार्थी")}</th>
                  <th>{t("Status", "Status", "स्थिति")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Successive percentages · set 2", "Percentages", 10, "64%", "8,204", "live"],
                  ["Pipes and cisterns · set 1", "Time & work", 12, "58%", "5,960", "live"],
                  ["Blood relations · set 3", "Logical", 10, "71%", "4,410", "live"],
                  ["Reading speed · set 1", "Reading", 6, "—", "—", "draft"],
                ].map(([n, tp, it, av, l, st]) => (
                  <tr key={n as string}>
                    <td className="small">
                      <b>{n}</b>
                    </td>
                    <td>
                      <Badge>{tp}</Badge>
                    </td>
                    <td className="r num">{it}</td>
                    <td className="r num">{av}</td>
                    <td className="r num">{l}</td>
                    <td>
                      <Status s={st === "live" ? "live" : "draft"}>{st === "live" ? "Live" : "Draft"}</Status>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {tab === "mocks" && (
        <div className="mock-builder">
          <section className="card">
            <div className="card-h">
              <span className="h3">{t("Patterns", "Patterns", "पैटर्न")}</span>
              <Gate mod="content" className="btn sm">
                <Plus />
              </Gate>
            </div>
            <div className="list">
              {[
                ["Mass-recruiter pattern A", "3 sections · 70 min", true],
                ["Mass-recruiter pattern B", "4 sections · 100 min", false],
                ["Product company OA (aptitude part)", "1 section · 25 min", false],
              ].map(([n, d, on]) => (
                <button key={n as string} className={`li ${on ? "on" : ""}`}>
                  <span className="grow">
                    <b className="small">{n as string}</b>
                    <span className="tiny faint" style={{ display: "block" }}>
                      {d as string}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="card-h">
              <span className="h3">Mass-recruiter pattern A</span>
              <Badge tone="tick" icon={<ShieldCheck />}>
                {t("Source verified", "Source verified", "स्रोत सत्यापित")}
              </Badge>
            </div>
            <div className="tbl-wrap" tabIndex={0}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>{t("Section", "Section", "खंड")}</th>
                    <th className="r">{t("Questions", "Sawaal", "प्रश्न")}</th>
                    <th className="r">{t("Minutes", "Minute", "मिनट")}</th>
                    <th className="r">{t("Right", "Sahi", "सही")}</th>
                    <th className="r">{t("Wrong", "Galat", "गलत")}</th>
                  </tr>
                </thead>
                <tbody>
                  {sections.map((x, i) => (
                    <tr key={x.n}>
                      <td className="small">
                        <b>{x.n}</b>
                      </td>
                      <td className="r">
                        <input
                          className="input sm cell-in"
                          value={x.q}
                          onChange={(e) => setSections((a) => a.map((y, k) => (k === i ? { ...y, q: Number(e.target.value) || 0 } : y)))}
                        />
                      </td>
                      <td className="r">
                        <input
                          className="input sm cell-in"
                          value={x.m}
                          onChange={(e) => setSections((a) => a.map((y, k) => (k === i ? { ...y, m: Number(e.target.value) || 0 } : y)))}
                        />
                      </td>
                      <td className="r num t-tick">+{x.plus}</td>
                      <td className={`r num ${x.minus ? "t-red" : "faint"}`}>{x.minus ? `−${x.minus}` : "0"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-f wrap">
              <span className="small">
                <b className="num">{totQ}</b> {t("questions", "sawaal", "प्रश्न")} · <b className="num">{totM}</b> {t("min", "min", "मिनट")}
              </span>
              <span className="grow" />
              <span className="tiny faint">{t("Source: recruiter's public test notice, checked 12 Oct by Ananya", "Source: recruiter ka public notice, 12 Oct ko Ananya ne jaancha", "स्रोत: सार्वजनिक सूचना")}</span>
            </div>
          </section>
          <Card title={t("Rules", "Niyam", "नियम")}>
            <div className="col g10">
              {[
                [t("Lock each section when its time ends", "Samay khatam par section lock", "समय पर लॉक"), true],
                [t("Shuffle questions and options", "Sawaal aur options shuffle", "शफ़ल"), true],
                [t("Calculator", "Calculator", "कैलकुलेटर"), false],
                [t("Sahayak during the test", "Test me Sahayak", "टेस्ट में सहायक"), false],
              ].map(([l, on]) => (
                <div key={l as string} className="row between small g12">
                  <span>{l as string}</span>
                  <Toggle on={on as boolean} onChange={() => {}} label={l as string} />
                </div>
              ))}
              <Link to="apt-mock" className="btn sm mt8">
                <Eye />
                {t("Preview as learner", "Learner ki tarah dekho", "पूर्वावलोकन")}
              </Link>
              <Gate mod="content" need="full" className="btn sm pri" onClick={() => toast(t("Pattern published · new mocks use it", "Pattern publish · naye mocks isi se", "प्रकाशित"))}>
                <Send />
                {t("Publish pattern", "Pattern publish", "प्रकाशित")}
              </Gate>
            </div>
          </Card>
        </div>
      )}
      {tab === "reports" && (
        <Card pad={false}>
          <div className="list">
            {[
              ["A 12 days, B 18 days, together 4 days…", t("'Answer should be 8 days, not 7⅓'", "'Jawab 8 din hona chahiye, 7⅓ nahi'", "उत्तर 8 दिन"), 3, true],
              ["Seating: 6 people, 2 rows…", t("'Two arrangements fit the clues'", "'Do arrangement fit hote hain'", "दो व्यवस्थाएँ"), 2, true],
              ["Choose the word closest to 'candid'", t("'Frank and open both look right'", "'Frank aur open dono sahi lagte'", "दोनों सही"), 1, false],
            ].map(([q, r, n, ok]) => (
              <div key={q as string} className="li">
                <span className="grow">
                  <b className="small">{q as string}</b>
                  <span className="tiny faint" style={{ display: "block" }}>
                    {r as string} · {n as number} {t("reports", "reports", "रिपोर्ट")}
                  </span>
                </span>
                {ok ? <Badge tone="red">{t("Key wrong: confirmed", "Key galat: sahi nikla", "पुष्ट")}</Badge> : <Badge>{t("Checking", "Jaanch", "जाँच")}</Badge>}
                <Gate mod="content" className="btn sm" onClick={() => setOpen(true)}>
                  {t("Fix item", "Item theek karo", "सुधारें")}
                </Gate>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={t("Edit item", "Item badlo", "आइटम संपादित")}
        footer={
          <>
            <button className="btn ghost" onClick={() => setOpen(false)}>
              {t("Cancel", "Raho", "रद्द")}
            </button>
            <Gate mod="content" className="btn pri grow" onClick={() => setOpen(false)}>
              {t("Send to review", "Review bhejo", "समीक्षा")}
            </Gate>
          </>
        }
      >
        <div className="col g12">
          <div className="field">
            <label>{t("Question", "Sawaal", "प्रश्न")}</label>
            <textarea aria-label={t("Question", "Sawaal", "प्रश्न")} className="textarea" defaultValue="The price of a phone rises by 20% in March and then falls by 20% in April. Compared with February, the April price:" />
          </div>
          {["Increases by 4%", "Decreases by 4%", "No change", "Decreases by 2%"].map((o, i) => (
            <div key={o} className="row g8">
              <span className={`radio`} aria-checked={i === 1} />
              <input className="input sm" defaultValue={o} />
            </div>
          ))}
          <div className="field">
            <label>{t("Shortcut", "Shortcut", "शॉर्टकट")}</label>
            <input aria-label={t("Shortcut", "Shortcut", "शॉर्टकट")} className="input" defaultValue="a + b + ab/100" />
          </div>
          <div className="row g12">
            <div className="field grow">
              <label>{t("Time target (s)", "Time target (s)", "समय लक्ष्य")}</label>
              <input aria-label={t("Time target (s)", "Time target (s)", "समय लक्ष्य")} className="input" defaultValue="40" />
            </div>
            <div className="field grow">
              <label>{t("Level", "Level", "स्तर")}</label>
              <select aria-label={t("Level", "Level", "स्तर")} className="select" defaultValue="2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    L{n - 1}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}

/* ---------------- courses & lessons (block editor) ---------------- */

export function AdmLessons() {
  const t = useT();
  const blocks: [ReactElement, string, string][] = [
    [<Heading key="a" />, t("Heading", "Heading", "शीर्षक"), "Deadlocks: the four conditions"],
    [<Type key="b" />, t("Text", "Text", "पाठ"), "A deadlock is when every process in a group waits for something only another process in the same group can release."],
    [<Image key="c" />, t("Visual", "Visual", "दृश्य"), "rag-cycle.json · resource allocation graph · 1 frame"],
    [<ListChecks key="d" />, t("List", "List", "सूची"), "Mutual exclusion · Hold and wait · No preemption · Circular wait"],
    [<MessageSquareQuote key="e" />, t("Callout", "Callout", "नोट"), "Break any one condition and the deadlock cannot happen."],
    [<CodeXml key="f" />, t("Quiz", "Quiz", "क्विज़"), "Two threads always lock A then B. Can they deadlock? (3 options)"],
  ];
  return (
    <div className="col g16">
      <AdmHead title={t("Courses & lessons", "Courses aur lessons", "कोर्स और पाठ")} sub={t("65 courses · 2,214 lessons · 3 languages", "65 courses · 2,214 lessons · 3 bhasha", "65 कोर्स")} />
      <div className="lesson-ed">
        <aside className="card ltree">
          <div className="card-h">
            <span className="h3">Operating systems</span>
          </div>
          {[
            ["1 · What an OS does", "live", 0],
            ["2 · Processes and threads", "live", 0],
            ["3 · Synchronisation", "live", 0],
            ["Race conditions", "live", 1],
            ["Mutex and semaphore", "live", 1],
            ["Deadlocks: the four conditions", "review", 1],
            ["Banker's algorithm", "draft", 1],
            ["4 · CPU scheduling", "draft", 0],
          ].map(([n, s, d]) => (
            <div key={n as string} className={`lt-row ${n === "Deadlocks: the four conditions" ? "on" : ""}`} style={{ paddingLeft: 14 + (d as number) * 16 }}>
              <span className={`lt-dot ${s}`} />
              <span className="ellipsis small">{n as string}</span>
            </div>
          ))}
        </aside>
        <section className="card blocks">
          <div className="card-h">
            <span className="h3">{t("Lesson editor", "Lesson editor", "पाठ संपादक")}</span>
            <Seg value="hg" onChange={() => {}} items={[{ id: "en", label: "EN ✓" }, { id: "hg", label: "HG ✓" }, { id: "hi", label: "हि …" }]} />
          </div>
          <div className="card-b col g8">
            {blocks.map(([ic, k, v], i) => (
              <div key={i} className="blk">
                <GripVertical className="grip" />
                <span className="blk-k">
                  {ic}
                  {k}
                </span>
                <span className="grow small">{v}</span>
              </div>
            ))}
            <button className="add-block">
              <Plus />
              {t("Add a block: text, code that runs, visual, callout, question", "Block jodo: text, chalne wala code, visual, callout, sawaal", "ब्लॉक जोड़ें")}
            </button>
          </div>
        </section>
        <aside className="col g12">
          <Card title={t("Publishing", "Publishing", "प्रकाशन")}>
            <div className="col g8 small">
              <div className="row between">
                <span className="muted">{t("Status", "Status", "स्थिति")}</span>
                <Status s="review">In review</Status>
              </div>
              <div className="row between">
                <span className="muted">{t("Reviewer", "Reviewer", "समीक्षक")}</span>
                <span>Ananya Rao</span>
              </div>
              <div className="row between">
                <span className="muted">{t("Hindi version", "Hindi version", "हिंदी संस्करण")}</span>
                <span className="t-coin">{t("in progress", "chal raha", "प्रगति में")}</span>
              </div>
              <Gate mod="content" className="btn pri block mt8">
                <Send />
                {t("Send to review", "Review bhejo", "समीक्षा हेतु")}
              </Gate>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- roadmaps & sheets ---------------- */

export function AdmRoadmaps() {
  const t = useT();
  const [sel, setSel] = useState("n3");
  const nodes = [
    { id: "n1", x: 60, y: 40, t: "Programming basics" },
    { id: "n2", x: 60, y: 140, t: "Arrays & strings" },
    { id: "n3", x: 60, y: 240, t: "Lists, stacks, queues" },
    { id: "n4", x: 330, y: 190, t: "Monotonic stack", opt: true },
    { id: "n5", x: 60, y: 340, t: "Recursion" },
    { id: "n6", x: 330, y: 340, t: "Backtracking", opt: true },
  ];
  const edges = [
    ["n1", "n2"],
    ["n2", "n3"],
    ["n3", "n4"],
    ["n3", "n5"],
    ["n5", "n6"],
  ];
  const pos = (id: string) => nodes.find((n) => n.id === id)!;
  return (
    <div className="col g16">
      <AdmHead
        title={t("Roadmaps & sheets", "Roadmaps aur sheets", "रोडमैप और शीट")}
        sub="SDE at a product company · v7 draft"
        actions={
          <>
            <Gate mod="content" className="btn">
              <Plus />
              {t("Add node", "Node jodo", "नोड जोड़ें")}
            </Gate>
            <Gate mod="content" need="full" className="btn pri">
              <Send />
              {t("Publish v7", "v7 publish", "v7 प्रकाशित")}
            </Gate>
          </>
        }
      />
      <div className="rm-ed">
        <section className="card rm-canvas paper-grid" tabIndex={0} aria-label={t("Roadmap canvas", "Roadmap canvas", "रोडमैप कैनवास")}>
          <svg width="100%" height="420" viewBox="0 0 560 420" aria-label="Roadmap graph editor">
            {edges.map(([a, b]) => {
              const A = pos(a);
              const B = pos(b);
              return <path key={a + b} d={`M${A.x + 90} ${A.y + 40} C ${A.x + 90} ${(A.y + B.y) / 2 + 40}, ${B.x + 90} ${(A.y + B.y) / 2}, ${B.x + 90} ${B.y}`} stroke="var(--ink-3)" strokeWidth="1.6" fill="none" strokeDasharray={B.opt ? "5 4" : undefined} />;
            })}
            {nodes.map((n) => (
              <g key={n.id} onClick={() => setSel(n.id)} style={{ cursor: "pointer" }}>
                <rect x={n.x} y={n.y} width="180" height="40" rx="10" fill="var(--panel)" stroke={sel === n.id ? "var(--pen)" : "var(--line-2)"} strokeWidth={sel === n.id ? 2.5 : 1.5} strokeDasharray={n.opt ? "5 4" : undefined} />
                <text x={n.x + 90} y={n.y + 25} textAnchor="middle" fontSize="13" fill="var(--ink)" fontFamily="var(--f-ui)" fontWeight="560">
                  {n.t}
                </text>
              </g>
            ))}
          </svg>
        </section>
        <aside className="col g12">
          <Card title={t("Node", "Node", "नोड")} icon={<Network className="ic" />}>
            <div className="col g10">
              <div className="field">
                <label>{t("Title", "Title", "शीर्षक")}</label>
                <input aria-label={t("Title", "Title", "शीर्षक")} className="input" defaultValue={pos(sel).t} key={sel} />
              </div>
              <div className="row between small">
                <span>{t("Required", "Zaroori", "आवश्यक")}</span>
                <Toggle on={!pos(sel).opt} onChange={() => {}} label="Required" />
              </div>
              <span className="eyebrow">{t("Linked content", "Judi content", "जुड़ी सामग्री")}</span>
              {["Lesson · Stack: the LIFO idea", "Problem · Valid brackets", "Quiz · Stacks in 10"].map((x) => (
                <div key={x} className="row g8 small">
                  <Link2 style={{ width: 14, height: 14 }} />
                  <span className="grow">{x}</span>
                </div>
              ))}
              <input className="input sm" placeholder={t("Search lessons, problems, quizzes…", "Lessons, problems, quiz khojo…", "खोजें…")} />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- companies data ---------------- */

export function AdmCompanies() {
  const t = useT();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("list");
  return (
    <div className="col g16">
      <AdmHead
        title={t("Companies data", "Companies data", "कंपनी डेटा")}
        sub={t("A fact shows to learners only when it has a source and a verifier. Company names in this mock are made up.", "Koi fact learners ko tabhi dikhega jab source aur verifier ho. Is mock me company naam nakli hain.", "स्रोत और सत्यापक के साथ।")}
        actions={
          <Gate mod="content" className="btn pri">
            <Plus />
            {t("Add company", "Company jodo", "कंपनी जोड़ें")}
          </Gate>
        }
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "list", label: t("Companies", "Companies", "कंपनियाँ"), count: 412 },
          { id: "queue", label: t("Facts to verify", "Verify karne wale facts", "सत्यापन"), count: 9 },
          { id: "sources", label: t("Sources", "Sources", "स्रोत") },
        ]}
      />
      {tab === "queue" && (
        <section className="card">
          <div className="tbl-wrap" tabIndex={0}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t("Fact", "Fact", "तथ्य")}</th>
                  <th>{t("Company", "Company", "कंपनी")}</th>
                  <th>{t("Evidence", "Saboot", "प्रमाण")}</th>
                  <th className="r">{t("Agree", "Mel", "सहमति")}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {[
                  ["OA has 2 coding + 20 MCQ, 90 min", "Nimbu Labs", "9 experiences · 1 job post", "9/9"],
                  ["Tech 2 asks LLD (parking lot)", "Kesar Cloud", "3 experiences", "2/3"],
                  ["CTC for SDE 1 is ₹[x] LPA", "Nimbu Labs", t("1 learner claim, no letter", "1 claim, letter nahi", "1 दावा"), "1/1"],
                  ["HR round asks to relocate", "Sitara Infotech", "5 experiences", "5/5"],
                ].map(([f, c, e, a]) => (
                  <tr key={f as string}>
                    <td className="small">
                      <b>{f}</b>
                    </td>
                    <td className="small">{c}</td>
                    <td className="small muted">{e}</td>
                    <td className="r num">{a}</td>
                    <td>
                      <span className="row g4">
                        <Gate mod="content" className="btn sm" onClick={() => toast(t("Verified · now visible to learners", "Verified · ab learners ko dikhega", "सत्यापित"))}>
                          <CircleCheck />
                          {t("Verify", "Verify", "सत्यापित")}
                        </Gate>
                        <Gate mod="content" className="btn sm ghost">
                          {t("Need more", "Aur chahiye", "और चाहिए")}
                        </Gate>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-f">
            <span className="tiny faint">{t("Pay and CTC need an offer letter or a public job post; one learner's word is not enough.", "Salary/CTC ke liye offer letter ya public job post chahiye; ek learner ki baat kaafi nahi.", "वेतन के लिए प्रमाण चाहिए।")}</span>
          </div>
        </section>
      )}
      {tab === "sources" && (
        <section className="card">
          <div className="tbl-wrap" tabIndex={0}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t("Source type", "Source type", "स्रोत")}</th>
                  <th className="r">{t("Count", "Ginti", "संख्या")}</th>
                  <th>{t("Trust", "Bharosa", "भरोसा")}</th>
                  <th>{t("Rule", "Niyam", "नियम")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [t("Interview experience with offer or invite mail", "Offer/invite mail wala experience", "ईमेल सहित"), "2,140", "tick", t("counts fully", "poora ginta", "पूरा")],
                  [t("Public job post or careers page", "Public job post", "जॉब पोस्ट"), "860", "tick", t("counts fully; link kept", "poora; link rakha", "पूरा")],
                  [t("Experience without proof", "Bina proof experience", "बिना प्रमाण"), "3,912", "coin", t("needs 3 that agree", "3 milne chahiye", "3 चाहिए")],
                  [t("Social media post", "Social media post", "सोशल"), "412", "red", t("never alone", "akela kabhi nahi", "कभी अकेले नहीं")],
                ].map(([k, c, tone, r]) => (
                  <tr key={k as string}>
                    <td className="small">{k}</td>
                    <td className="r num">{c}</td>
                    <td>
                      <Badge tone={tone as "tick"}>{tone === "tick" ? t("High", "Zyada", "उच्च") : tone === "coin" ? t("Medium", "Beech", "मध्यम") : t("Low", "Kam", "कम")}</Badge>
                    </td>
                    <td className="small muted">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {tab === "list" && (
        <section className="card">
          <div className="tbl-wrap" tabIndex={0}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t("Company", "Company", "कंपनी")}</th>
                  <th>{t("Type", "Type", "प्रकार")}</th>
                  <th className="r">{t("Sources", "Sources", "स्रोत")}</th>
                  <th>{t("Verified facts", "Verified facts", "सत्यापित")}</th>
                  <th>{t("Last checked", "Last checked", "अंतिम जाँच")}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {[
                  ["Nimbu Labs", "Product", 16, 92, "12 Oct"],
                  ["Sitara Infotech", "Service", 24, 100, "8 Oct"],
                  ["Kesar Cloud", "Product", 6, 67, "2 Sep"],
                  ["Jugnu Apps", "Startup", 3, 40, "—"],
                  ["Patang Tech", "Product", 11, 82, "10 Oct"],
                  ["Megh Data", "Product", 7, 71, "29 Sep"],
                  ["Bodhi Services", "Service", 19, 95, "14 Oct"],
                  ["Tara Fintech", "Startup", 5, 60, "1 Oct"],
                ].map(([n, ty, s, v, d]) => (
                  <tr key={n as string} onClick={() => setOpen(true)} style={{ cursor: "pointer" }}>
                    <td className="row g8">
                      <Building2 style={{ width: 15, height: 15 }} className="faint" />
                      <b className="small">{n}</b>
                    </td>
                    <td>{ty}</td>
                    <td className="r num">{s}</td>
                    <td style={{ minWidth: 160 }}>
                      <div className="row g8">
                        <div className="grow">
                          <Meter v={v as number} tone={(v as number) > 80 ? "tick" : (v as number) > 50 ? "coin" : "red"} size="thin" />
                        </div>
                        <span className="tiny num">{v}%</span>
                      </div>
                    </td>
                    <td className="faint small">{d}</td>
                    <td>
                      <ExternalLink style={{ width: 14, height: 14 }} className="faint" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <Drawer open={open} onClose={() => setOpen(false)} title="Nimbu Labs · facts">
        <div className="col g10">
          {[
            ["Rounds: OA → 2 tech → HR", "14 experiences", true],
            ["OA: 90 min, 2 coding + 20 MCQ", "9 experiences · 1 job post", true],
            ["CTC for SDE 1", "No source yet", false],
          ].map(([f, s, ok]) => (
            <div key={f as string} className={`fact-row ${ok ? "" : "bad"}`}>
              {ok ? <ShieldCheck style={{ color: "var(--tick)" }} /> : <TriangleAlert style={{ color: "var(--red-text)" }} />}
              <div className="grow">
                <b className="small">{f as string}</b>
                <span className="tiny faint" style={{ display: "block" }}>
                  {s as string} {ok ? "· verified by Ananya" : "· hidden from learners"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  );
}

/* ---------------- factory ---------------- */

export function AdmFactory() {
  const t = useT();
  const toast = useToast();
  const [kill, setKill] = useState(false);
  return (
    <div className="col g16">
      <AdmHead
        title={t("Content factory", "Content factory", "कंटेंट फ़ैक्टरी")}
        sub={t("AI drafts in batches at night; every item goes through machine checks, then a human reviewer.", "Raat me AI batches me draft karta hai; har item machine checks aur phir reviewer se guzarta hai.", "रात में बैच।")}
        actions={
          <Gate mod="factory" need="full" className="btn pri">
            <Factory />
            {t("New batch", "Naya batch", "नया बैच")}
          </Gate>
        }
      />
      <div className="stat-strip" style={{ ["--n" as string]: 4 }}>
        {[
          [t("Spend today", "Aaj kharch", "आज खर्च"), "$41.20", t("cap $60", "cap $60", "सीमा $60")],
          [t("Items tonight", "Aaj raat items", "आज रात"), "320", "01:00–05:00"],
          [t("Pass rate (checks)", "Pass rate", "पास दर"), "84%", "+3 pts"],
          [t("Waiting for review", "Review baaki", "समीक्षा बाकी"), "64", t("SLA 48 h", "SLA 48 h", "SLA 48 घं")],
        ].map(([k, v, d]) => (
          <div key={k} className="stat">
            <span className="k">{k}</span>
            <span className="v">{v}</span>
            <span className="d">{d}</span>
          </div>
        ))}
      </div>
      <section className="card">
        <div className="tbl-wrap" tabIndex={0}>
          <table className="tbl">
            <thead>
              <tr>
                <th>{t("Batch", "Batch", "बैच")}</th>
                <th>{t("Plan", "Plan", "योजना")}</th>
                <th style={{ minWidth: 220 }}>{t("Stages", "Stages", "चरण")}</th>
                <th className="r">{t("Spend", "Kharch", "खर्च")}</th>
                <th>{t("Status", "Status", "स्थिति")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[
                ["#14", "DP problems × 60, L3–L4", [30, 18, 12, 0], "$12.80", "run"],
                ["#13", "Aptitude · percentages × 200", [140, 40, 0, 20], "$6.10", "done"],
                ["#12", "Lessons · CN Hindi × 24", [10, 6, 0, 8], "$9.40", "pause"],
              ].map(([b, p, st, sp, s]) => {
                const [ok, rev, fail, pub] = st as number[];
                const tot = ok + rev + fail + pub;
                return (
                  <tr key={b as string}>
                    <td className="mono">{b}</td>
                    <td className="small">{p}</td>
                    <td>
                      <div className="stack-bar">
                        <i style={{ width: `${(pub / tot) * 100}%`, background: "var(--tick)" }} />
                        <i style={{ width: `${(ok / tot) * 100}%`, background: "var(--ai)" }} />
                        <i style={{ width: `${(rev / tot) * 100}%`, background: "var(--coin)" }} />
                        <i style={{ width: `${(fail / tot) * 100}%`, background: "var(--red)" }} />
                      </div>
                      <span className="tiny faint">
                        {pub} {t("published", "publish", "प्रकाशित")} · {ok} {t("checked", "checked", "जाँचे")} · {rev} {t("review", "review", "समीक्षा")} · <span className="t-red">{fail} {t("failed", "fail", "विफल")}</span>
                      </span>
                    </td>
                    <td className="r num">{sp}</td>
                    <td>{s === "run" ? <Status s="info">{t("Running", "Chal raha", "चालू")}</Status> : s === "done" ? <Status s="live">{t("Done", "Ho gaya", "पूरा")}</Status> : <Status s="review">{t("Paused", "Ruka", "रुका")}</Status>}</td>
                    <td>
                      <span className="row g4">
                        <Gate mod="factory" need="full" className="icon-btn sm" label={s === "pause" ? t("Resume batch", "Batch chalao", "बैच चलाएँ") : t("Pause batch", "Batch roko", "बैच रोकें")} onClick={() => toast(t("Batch paused", "Batch ruka", "बैच रुका"))}>
                          {s === "pause" ? <Play /> : <Pause />}
                        </Gate>
                        <Gate mod="factory" need="full" className="icon-btn sm" label={t("Stop batch", "Batch band karo", "बैच बंद करें")} onClick={() => setKill(true)}>
                          <Square />
                        </Gate>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <Card title={t("Batch #14 · why items failed", "Batch #14 · fail kyun", "विफलता के कारण")} icon={<Sparkles className="ic" />}>
        <div className="col g8">
          {[
            ["Duplicate of an existing problem (> 0.8 similarity)", 7],
            ["Reference solution TLE on generated tests", 3],
            ["Second model disagrees on 1+ test", 2],
          ].map(([r, n]) => (
            <div key={r as string} className="row g10 small">
              <span className="grow">{r}</span>
              <b className="num">{n}</b>
              <button className="btn sm">{t("Retry these", "Dobara", "पुनः")}</button>
            </div>
          ))}
          <span className="tiny faint row g4">
            <Clock style={{ width: 12, height: 12 }} />
            {t("Night window 01:00–05:00 · daily cap $60 · duplicate threshold 0.8", "Raat 01:00–05:00 · cap $60 · duplicate 0.8", "रात 1–5")}
          </span>
        </div>
      </Card>
      <FourEyes open={kill} onClose={() => setKill(false)} title={t("Stop batch #14", "Batch #14 roko", "बैच रोकें")} what="Stops all running stages; drafted items stay for review." needs="Content admin" />
    </div>
  );
}

/* ================= Content (Learn launch F4 §3.11, F1 §3.9, F2 §3.7.3, F3 §3.9; P01 mock) =================
   One screen for every problem, quiz and lesson on the practice site: Items | Bulk upload | Media | Approvals, and an
   item page with Overview, Edit (both languages), Preview, Tests, Versions and Activity. Publish, review, delete and
   export need two-step sign-in (mock switch totp=off shows that). Mock switches (VAR="…"): ctab, csel, mdraw, cst =
   first | nomatch | loading | error (Content page, F4 §3.11's five states; "checking" is the live badge on a row);
   citem, cedit, celang, ccmp, crd, vdraw, cist = loading | error | missing (item page). */

type CState = "checking" | "draft" | "live" | "waiting" | "unpub" | "retired" | "removed";
type CRow = {
  id: string;
  k: "DSA" | "SQL" | "MCQ" | "Lesson";
  title: string;
  slug: string;
  lv: 1 | 2 | 3 | 4 | 5;
  tier: "Free" | "Plus";
  st: CState;
  ver: string;
  langs: ("EN" | "HG")[];
  needHg?: boolean;
  solved: string;
  upd: string;
  by: string;
  chips?: string[];
  pics?: number;
  vis?: number;
};

const CROWS: CRow[] = [
  { id: "c1", k: "DSA", title: "Valid brackets", slug: "dsa/valid-brackets", lv: 2, tier: "Free", st: "waiting", ver: "v4 · live v3", langs: ["EN", "HG"], solved: "1,906", upd: "10:02", by: "Kabir", vis: 1 },
  { id: "c2", k: "DSA", title: "Pair with target sum", slug: "dsa/pair-with-target-sum", lv: 2, tier: "Free", st: "live", ver: "v5", langs: ["EN", "HG"], solved: "2,140", upd: "2 h", by: "Riya", vis: 1 },
  { id: "c3", k: "DSA", title: "Grid paths around a wall", slug: "dsa/grid-paths-wall", lv: 3, tier: "Plus", st: "checking", ver: "v1", langs: ["EN", "HG"], solved: "—", upd: "now", by: "Upload 4471", vis: 1 },
  { id: "c4", k: "Lesson", title: "Prefix sums in one pass", slug: "dsa/prefix-sums-1d", lv: 1, tier: "Free", st: "draft", ver: "v1", langs: ["EN"], needHg: true, solved: "—", upd: "Yesterday", by: "Riya", chips: ["AI draft"] },
  { id: "c5", k: "MCQ", title: "Figure series: dot and triangle", slug: "apt/figure-series-dot", lv: 2, tier: "Free", st: "live", ver: "v2", langs: ["EN", "HG"], solved: "812", upd: "18 Nov", by: "Neha", pics: 5 },
  { id: "c6", k: "SQL", title: "Top 3 per branch without an offer", slug: "sql/top3-no-offer", lv: 3, tier: "Plus", st: "unpub", ver: "v2", langs: ["EN", "HG"], solved: "344", upd: "12 Nov", by: "Kabir" },
  { id: "c7", k: "Lesson", title: "Deadlocks: the four conditions", slug: "os/deadlock-conditions", lv: 2, tier: "Free", st: "live", ver: "—", langs: ["EN", "HG"], solved: "5,210", upd: "12 Oct", by: "Aditi", chips: ["Not versioned"], pics: 1 },
  { id: "c8", k: "DSA", title: "Pair sum (old)", slug: "dsa/pair-sum-old", lv: 2, tier: "Free", st: "retired", ver: "v2", langs: ["EN"], solved: "1,120", upd: "2 Sep", by: "Aditi" },
];

function StateBadge({ st, v }: { st: CState; v?: string }) {
  const t = useT();
  const m: Record<CState, [string, string, ReactElement | null]> = {
    checking: ["info", t("Checking", "Jaanch chal rahi", "जाँच जारी"), <RefreshCw key="i" className="spin-slow" />],
    draft: ["draft", t("Draft", "Draft", "मसौदा"), null],
    live: ["live", t("Live", "Live", "लाइव"), null],
    waiting: ["pen", t(`Live · ${v ?? "v4"} waiting`, `Live · ${v ?? "v4"} ruka hua`, `लाइव · ${v ?? "v4"} प्रतीक्षा`), null],
    unpub: ["unpub", t("Unpublished", "Unpublished", "अप्रकाशित"), null],
    retired: ["retired", t("Retired", "Retired", "हटाया"), <Archive key="i" />],
    removed: ["bad", t("Removed", "Removed", "मिटाया"), null],
  };
  const [cls, label, icon] = m[st];
  return (
    <span className={`cstate ${cls}`}>
      {icon}
      {label}
    </span>
  );
}

function LangChips({ langs, needHg }: { langs: ("EN" | "HG")[]; needHg?: boolean }) {
  const t = useT();
  return (
    <span className="lang-chips">
      {langs.map((l) => (
        <span key={l} className="lchip" aria-label={l === "EN" ? "English" : "Hinglish"}>
          {l}
        </span>
      ))}
      {needHg && (
        <span className="lchip missing" aria-label={t("Hinglish missing", "Hinglish nahi hai", "हिंग्लिश नहीं")}>
          {t("HG missing", "HG nahi", "HG नहीं")}
        </span>
      )}
    </span>
  );
}

/** A row of figures that also filter the list (F4: FigureStrip, each figure a button). */
function FigureStrip({ items, value, onChange }: { items: [string, string, string][]; value?: string; onChange?: (id: string) => void }) {
  return (
    <div className="fstrip">
      {items.map(([id, n, l]) => (
        <button key={id} className="fs-item" aria-pressed={value === id} onClick={() => onChange?.(value === id ? "" : id)}>
          <b className="num">{n}</b>
          <span>{l}</span>
        </button>
      ))}
    </div>
  );
}

function ContentFilters() {
  const t = useT();
  const sels: [string, string[]][] = [
    [t("Type", "Type", "प्रकार"), ["All", "DSA", "SQL", "MCQ", "Lesson"]],
    [t("Track", "Track", "ट्रैक"), ["All", "DSA + CP", "Aptitude", "OS"]],
    [t("Level", "Level", "स्तर"), ["All", "L0", "L1", "L2", "L3", "L4"]],
    [t("Tier", "Tier", "स्तर"), ["All", "Free", "Plus"]],
    [t("State", "State", "स्थिति"), ["All", "Live", "Draft", "Waiting", "Unpublished", "Retired"]],
    [t("Language", "Bhasha", "भाषा"), ["All", "Both", "English only", "Hinglish missing"]],
    [t("Source", "Source", "स्रोत"), ["All", "Bundle", "Console", "Hand-made"]],
  ];
  return (
    <div className="toolbar ct-bar">
      <label className="input-ic ct-search">
        <Search />
        <span className="sr-only">{t("Search", "Khojo", "खोजें")}</span>
        <input className="input sm" placeholder={t("Title or address", "Title ya address", "शीर्षक या पता")} />
      </label>
      {sels.map(([l, o]) => (
        <label key={l} className="ct-sel">
          <span>{l}</span>
          <select className="select sm" defaultValue={o[0]}>
            {o.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

function ItemsTab({ onUpload }: { onUpload: () => void }) {
  const t = useT();
  const toast = useToast();
  const [csel] = useVariant("csel", "none");
  const [cst, setCst] = useVariant("cst", "ok");
  const s = useSelection(
    CROWS.map((r) => r.id),
    csel === "two" ? ["c2", "c5"] : [],
  );
  const [retire, setRetire] = useState(false);
  const firstLoad = useFirstLoad();
  const loading = firstLoad || cst === "loading";
  // F4 §3.11, DESIGN-SYSTEM §9: first time, no match, loading, error; "checking" is the live badge on a waiting row.
  if (cst === "first")
    return (
      <section className="card">
        <Empty
          title={t("No content yet", "Abhi koi content nahi", "अभी कोई सामग्री नहीं")}
          body={t("Upload a bundle from the content factory, or make one item here by hand. Both go through the same checks before anyone sees them.", "Content factory ka bundle upload karo, ya yahin haath se ek item banao. Dono kisi ke dekhne se pehle wahi checks se guzarte hain.", "बंडल अपलोड करें या एक आइटम बनाएँ।")}
          action={
            <div className="row wrap g8" style={{ justifyContent: "center" }}>
              <Gate mod="content" className="btn" onClick={onUpload}>
                <Upload />
                {t("Upload a bundle", "Bundle upload", "बंडल अपलोड")}
              </Gate>
              <Gate mod="content" className="btn pri" onClick={() => navigate("adm-content-item")}>
                <Plus />
                {t("New item", "Naya item", "नया आइटम")}
              </Gate>
            </div>
          }
        />
      </section>
    );
  const rows = cst === "nomatch" || cst === "error" ? [] : CROWS;
  return (
    <section className="card">
      <ContentFilters />
      {cst === "error" && (
        <div className="banner red ct-state" role="alert">
          <CircleX />
          <span className="small grow">
            {t("Could not load the items: the server did not answer in time. Nothing was changed.", "Items load nahi hue: server time par nahi bola. Kuch nahi badla.", "आइटम लोड नहीं हुए। कुछ नहीं बदला।")}
            <span className="tiny faint mono"> · ref 7KQ2-504</span>
          </span>
          <button className="btn sm" onClick={() => setCst("ok")}>
            <RotateCw />
            {t("Try again", "Phir koshish", "फिर कोशिश")}
          </button>
        </div>
      )}
      <div style={{ padding: s.count ? "8px 12px" : 0 }}>
        <BulkBar count={s.count} total={1284} onAll={() => toast(t("600 keys selected: the rest stay for the next batch", "600 chune: baaki agle batch me", "600 चुने"))} onClear={s.clear}>
          <Gate mod="review" need="full" twoStep className="btn" onClick={() => toast(t("2 publish, 0 skipped", "2 publish, 0 chhoote", "2 प्रकाशित"))}>
            <Send />
            {t("Publish", "Publish", "प्रकाशित")}
          </Gate>
          <Gate mod="review" need="full" twoStep className="btn">
            <EyeOff />
            {t("Unpublish", "Unpublish", "अप्रकाशित")}
          </Gate>
          <Gate mod="content" className="btn" onClick={() => toast(t("Checks re-run for 2 items", "2 items ke checks dobara", "जाँच दोबारा"))}>
            <RotateCw />
            {t("Re-run checks", "Checks dobara", "जाँच दोबारा")}
          </Gate>
          <Gate mod="content" need="full" twoStep className="btn">
            <Download />
            {t("Export", "Export", "निर्यात")}
          </Gate>
          <Gate mod="review" need="full" twoStep className="btn" onClick={() => setRetire(true)}>
            <Archive />
            {t("Retire", "Retire", "हटाएँ")}
          </Gate>
        </BulkBar>
      </div>
      <div className="tbl-wrap" tabIndex={0} role="region" aria-label={t("Content items", "Content items", "सामग्री")}>
        <table className="tbl ctbl">
          <thead>
            <tr>
              <th style={{ width: 36 }}>{s.box("__all")}</th>
              <th scope="col">{t("Item", "Item", "आइटम")}</th>
              <th scope="col">{t("Type", "Type", "प्रकार")}</th>
              <th scope="col">{t("Level", "Level", "स्तर")}</th>
              <th scope="col">{t("Tier", "Tier", "स्तर")}</th>
              <th scope="col">{t("State", "State", "स्थिति")}</th>
              <th scope="col">{t("Languages", "Bhasha", "भाषा")}</th>
              <th scope="col">Ver</th>
              <th scope="col" className="r">
                {t("Solved by", "Solve kiya", "हल किया")}
              </th>
              <th scope="col">{t("Updated", "Updated", "अद्यतन")}</th>
              <th>
                <span className="sr-only">{t("Actions", "Kaam", "कार्य")}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkelRows cols={11} rows={6} />
            ) : cst === "nomatch" ? (
              <tr>
                <td colSpan={11}>
                  <div className="ct-nomatch">
                    <Search aria-hidden="true" />
                    <b>{t("No item matches these filters", "In filters se koi item nahi milta", "इन फ़िल्टरों से कोई आइटम नहीं")}</b>
                    <span className="small muted">{t("Level L4 · State Waiting · Language Hinglish missing", "Level L4 · State Waiting · Bhasha Hinglish missing", "स्तर L4 · प्रतीक्षा · हिंग्लिश नहीं")}</span>
                    <button className="btn sm" onClick={() => setCst("ok")}>
                      <X />
                      {t("Clear filters", "Filters hatao", "फ़िल्टर हटाएँ")}
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} aria-selected={!!s.sel[r.id]}>
                  <td data-label="">{s.box(r.id)}</td>
                  <td data-label={t("Item", "Item", "आइटम")}>
                    <span className="ct-item">
                      <Link to="adm-content-item" className="ct-title">
                        {r.title}
                      </Link>
                      <span className="tiny mono faint">{r.slug}</span>
                      {(r.chips?.length || r.pics || r.vis) && (
                        <span className="row wrap g4">
                          {r.chips?.map((c) => (
                            <span key={c} className={`chip-s ${c === "AI draft" ? "ai" : ""}`}>
                              {c === "AI draft" ? <Sparkles /> : null}
                              {c}
                            </span>
                          ))}
                          {r.vis ? (
                            <span className="chip-s">
                              <Play />
                              {t(`${r.vis} dry run`, `${r.vis} dry run`, `${r.vis} ड्राई रन`)}
                            </span>
                          ) : null}
                          {r.pics ? (
                            <span className="chip-s">
                              <Image />
                              {r.pics === 1 ? t("1 picture", "1 picture", "1 चित्र") : t(`${r.pics} pictures`, `${r.pics} pictures`, `${r.pics} चित्र`)}
                            </span>
                          ) : null}
                        </span>
                      )}
                    </span>
                  </td>
                  <td data-label={t("Type", "Type", "प्रकार")}>{r.k}</td>
                  <td data-label={t("Level", "Level", "स्तर")}>
                    <Level n={r.lv} short />
                  </td>
                  <td data-label={t("Tier", "Tier", "स्तर")}>{r.tier === "Plus" ? <Badge tone="coin">Plus</Badge> : <span className="small">{t("Free", "Free", "फ़्री")}</span>}</td>
                  <td data-label={t("State", "State", "स्थिति")}>
                    <StateBadge st={r.st} />
                  </td>
                  <td data-label={t("Languages", "Bhasha", "भाषा")}>
                    <LangChips langs={r.langs} needHg={r.needHg} />
                  </td>
                  <td data-label="Ver" className="mono tiny nowrap">
                    {r.ver}
                  </td>
                  <td data-label={t("Solved by", "Solve kiya", "हल किया")} className="r num">
                    {r.solved}
                  </td>
                  <td data-label={t("Updated", "Updated", "अद्यतन")} className="small">
                    {r.upd}
                    <span className="tiny faint"> · {r.by}</span>
                  </td>
                  <td data-label="">
                    <RowMenu
                      items={[
                        { label: t("Open", "Kholo", "खोलें"), icon: <ExternalLink />, onClick: () => navigate("adm-content-item") },
                        { label: t("Preview on Learn", "Learn par dekho", "लर्न पर देखें"), icon: <Eye /> },
                        { label: t("Duplicate", "Duplicate", "प्रतिलिपि"), icon: <Copy /> },
                        { label: t("Export JSON", "JSON export", "JSON निर्यात"), icon: <FileJson /> },
                        { label: t("Unpublish…", "Unpublish…", "अप्रकाशित…"), icon: <EyeOff /> },
                        { label: t("Retire…", "Retire…", "हटाएँ…"), icon: <Archive />, danger: true, onClick: () => setRetire(true) },
                      ]}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {cst === "ok" && <Pager total="1,284" shown="1–8" />}
      <ReasonDialog
        open={retire}
        onClose={() => setRetire(false)}
        title={t("Retire these items?", "In items ko retire karein?", "इन्हें हटाएँ?")}
        what={t("They stop showing on Learn and leave their tracks. The address stays taken; you can restore them.", "Learn par dikhna band, tracks se hat jaate hain. Address wahi rehta hai; wapas laa sakte ho.", "लर्न से हटेंगे; वापस ला सकते हैं।")}
        who={t("2,952 learners keep their submissions, notes and streaks; their history shows the title with 'retired'.", "2,952 learners ke submissions, notes aur streak bache rehte; unki history me title ke saath 'retired'.", "सीखने वालों का इतिहास बचा रहता है।")}
        confirm={t("Retire 2 items", "2 items retire karo", "2 हटाएँ")}
        danger
        done={t("Retired 2 · logged", "2 retire · log hua", "2 हटाए · लॉग")}
      />
    </section>
  );
}

function UploadTab({ openVisuals }: { openVisuals: () => void }) {
  const t = useT();
  const [f, setF] = useState("all");
  // [slug, title, passed, languages, Hinglish missing, dry runs, pictures, why it failed, the gate that failed]
  const rows: [string, string, boolean, ("EN" | "HG")[], boolean, number, number, string, string][] = [
    ["dsa/valid-brackets", "Valid brackets", true, ["EN", "HG"], false, 1, 0, "", ""],
    ["dsa/grid-paths-wall", "Grid paths around a wall", true, ["EN", "HG"], false, 1, 0, "", ""],
    ["apt/figure-series-dot", "Figure series: dot and triangle", false, ["EN", "HG"], false, 0, 5, t("Media: the Hinglish alt of opt-d is missing (M7). Add translations.hi-Latn.media[opt-d].alt.", "Media: opt-d ka Hinglish alt nahi hai (M7). translations.hi-Latn.media[opt-d].alt jodo.", "मीडिया: opt-d का हिंग्लिश alt नहीं।"), "media"],
    ["dsa/prefix-sums-1d", "Prefix sums in one pass", false, ["EN"], true, 0, 0, t("Language: Hinglish is missing (L1). Add translations.hi-Latn.", "Bhasha: Hinglish nahi hai (L1). translations.hi-Latn jodo.", "भाषा: हिंग्लिश नहीं।"), "language"],
  ];
  return (
    <section className="card">
      <div className="card-h">
        <Upload className="ic" />
        <span className="h3">{t("Upload 4471 · dsa-cp-s3-batch-2.zip", "Upload 4471 · dsa-cp-s3-batch-2.zip", "अपलोड 4471")}</span>
        <span className="grow" />
        <Seg
          label={t("Show", "Dikhao", "दिखाएँ")}
          value={f}
          onChange={setF}
          items={[
            { id: "all", label: t("All 4", "Saare 4", "सभी 4") },
            { id: "fail", label: t("Failed 2", "Fail 2", "विफल 2") },
            { id: "pass", label: t("Passed 2", "Pass 2", "पास 2") },
            { id: "lang", label: t("Missing a language", "Bhasha kam", "भाषा कम") },
          ]}
        />
      </div>
      <ul className="up-rows">
        {rows
          .filter((r) => (f === "fail" ? !r[2] : f === "pass" ? r[2] : f === "lang" ? r[4] : true))
          .map(([slug, n, ok, langs, miss, vis, pics, why, failed]) => (
            <li key={slug} className={`up-row ${ok ? "" : "bad"}`}>
              {ok ? <CircleCheck className="t-tick" aria-label={t("Passed", "Pass", "पास")} /> : <CircleX className="t-red" aria-label={t("Failed", "Fail", "विफल")} />}
              <div className="grow">
                <b className="small">{n}</b>
                <span className="tiny mono faint"> {slug}</span>
                <div className="row wrap g6 mt4">
                  <LangChips langs={langs} needHg={miss} />
                  {["schema", "rules", "language", "runner", vis ? "visual" : "", pics ? "media" : "", "time-limit", "mutation"]
                    .filter(Boolean)
                    .map((g) => (
                      <span key={g} className={`gate-w ${g === failed ? "bad" : ""}`}>
                        {g === failed ? <CircleX /> : <Check />}
                        {g}
                      </span>
                    ))}
                </div>
                {why && <p className="small t-red mt4">{why}</p>}
                {pics > 0 && (
                  <details className="up-pics" open={failed === "media"}>
                    <summary className="small">{t(`Pictures (${pics})`, `Pictures (${pics})`, `चित्र (${pics})`)}</summary>
                    {/* F3 §3.9: each picture with its key, size and the alt in every language, so the reviewer reads the
                        Hinglish alt here; a missing one is a dashed --coin chip. */}
                    <ul className="up-pic-list">
                      {UPLOAD_PICS.map((p) => (
                        <li key={p.key} className="up-pic">
                          <span className="fig-mat thumb">
                            <img src={p.src} width={64} height={Math.round((64 * p.h) / p.w)} alt="" />
                          </span>
                          <div className="col g4 grow" style={{ minWidth: 0 }}>
                            <span className="mono tiny">{p.key}</span>
                            <span className="tiny faint num">
                              {p.w} × {p.h} · {p.kb} KB
                            </span>
                            <span className="up-alt tiny" lang="en">
                              <b>EN</b> {p.en}
                            </span>
                            {p.hg ? (
                              <span className="up-alt tiny" lang="en-IN">
                                <b>HG</b> {p.hg}
                              </span>
                            ) : (
                              <span className="lchip missing up-alt-miss">{t("HG alt missing", "HG alt nahi", "HG alt नहीं")}</span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
              {vis > 0 && (
                <button className="btn sm" onClick={openVisuals}>
                  <Play />
                  {t(`Preview visuals (${vis})`, `Visuals dekho (${vis})`, `दृश्य देखें (${vis})`)}
                </button>
              )}
            </li>
          ))}
      </ul>
    </section>
  );
}

/* The figure-series bundle's pictures as the upload report lists them: alt describes, never gives the answer away. */
const UPLOAD_PICS: { key: string; src: string; w: number; h: number; kb: number; en: string; hg?: string }[] = [
  { key: "series", src: PICS.stem.src, w: 1600, h: 420, kb: 21, en: "Four squares in a row. 1: dot top-left, triangle pointing up. 2: dot top-right, triangle pointing right. 3: dot bottom-right, triangle pointing down. 4: dashed, with a question mark.", hg: "Ek line me chaar square. 1: dot upar-baayein, triangle upar. 2: dot upar-daayein, triangle daayein. 3: dot neeche-daayein, triangle neeche. 4: dashed, sawaal ka nishaan." },
  { key: "opt-a", src: PICS.opts[0].src, w: 800, h: 800, kb: 9, en: "Square with the dot in the bottom-left corner and the triangle pointing left.", hg: "Square: dot neeche-baayein kone me, triangle baayein ki taraf." },
  { key: "opt-b", src: PICS.opts[1].src, w: 800, h: 800, kb: 9, en: "Square with the dot in the bottom-left corner and the triangle pointing up.", hg: "Square: dot neeche-baayein kone me, triangle upar ki taraf." },
  { key: "opt-c", src: PICS.opts[2].src, w: 800, h: 800, kb: 9, en: "Square with the dot in the top-left corner and the triangle pointing left.", hg: "Square: dot upar-baayein kone me, triangle baayein ki taraf." },
  { key: "opt-d", src: PICS.opts[3].src, w: 800, h: 800, kb: 8, en: "Square with the dot in the bottom-right corner and the triangle pointing left." },
];

type MediaCard = { name: string; src: string; w: number; h: number; kb: number; uses: number; en: boolean; hg: boolean };
const MEDIA: MediaCard[] = [
  { name: "dining-table.webp", src: PICS.dining.src, w: 1600, h: 1025, kb: 64, uses: 1, en: true, hg: true },
  { name: "series-stem.webp", src: PICS.stem.src, w: 1600, h: 420, kb: 21, uses: 1, en: true, hg: true },
  { name: "series-opt-a.webp", src: PICS.opts[0].src, w: 800, h: 800, kb: 9, uses: 1, en: true, hg: true },
  { name: "venn-two-sets.webp", src: PICS.venn.src, w: 1600, h: 990, kb: 33, uses: 3, en: true, hg: false },
  { name: "clock-4-40.webp", src: PICS.clock.src, w: 1200, h: 1200, kb: 27, uses: 0, en: true, hg: true },
  { name: "di-bars-5.webp", src: PICS.bars.src, w: 1600, h: 990, kb: 18, uses: 2, en: true, hg: true },
];

function MediaTab() {
  const t = useT();
  const toast = useToast();
  const [mdraw, setMdraw] = useVariant("mdraw", "closed");
  const [f, setF] = useState("all");
  const [block, setBlock] = useState(false);
  const cur = MEDIA[3];
  return (
    <section className="col g12">
      <div className="dropzone">
        <ImageUp aria-hidden="true" />
        <div className="grow">
          <b className="small">{t("Drop pictures here, or choose files", "Pictures yahan daalo, ya files chuno", "चित्र यहाँ डालें")}</b>
          <p className="tiny faint">{t("PNG, JPEG, GIF or WebP up to 5 MB. We re-encode to WebP at 1600 and 800 px and keep them in a private bucket.", "PNG, JPEG, GIF ya WebP, 5 MB tak. Hum WebP 1600 aur 800 px me badal kar private bucket me rakhte hain.", "5 MB तक; WebP 1600/800 px में।")}</p>
        </div>
        <Gate mod="content" className="btn">
          <Upload />
          {t("Choose files", "Files chuno", "फ़ाइलें चुनें")}
        </Gate>
      </div>
      <section className="card">
        <div className="toolbar">
          <label className="input-ic" style={{ width: 260, maxWidth: "100%" }}>
            <Search />
            <span className="sr-only">{t("Search pictures", "Pictures khojo", "चित्र खोजें")}</span>
            <input className="input sm" placeholder={t("Name or item address", "Naam ya item ka address", "नाम या पता")} />
          </label>
          <Seg
            label={t("Show", "Dikhao", "दिखाएँ")}
            value={f}
            onChange={setF}
            items={[
              { id: "all", label: t("All", "Saare", "सभी") },
              { id: "used", label: t("Used", "Use me", "उपयोग में") },
              { id: "unused", label: t("Unused", "Use nahi", "अप्रयुक्त") },
            ]}
          />
        </div>
        <div className="media-grid">
          {MEDIA.filter((m) => (f === "used" ? m.uses > 0 : f === "unused" ? m.uses === 0 : true)).map((m) => (
            <button key={m.name} className="media-card" onClick={() => setMdraw("open")}>
              <span className="fig-mat">
                <img src={m.src} width={m.w} height={m.h} alt="" />
              </span>
              <span className="mc-name mono tiny">{m.name}</span>
              <span className="tiny faint num">
                {m.w} × {m.h} · {m.kb} KB
              </span>
              <span className="row between">
                <span className={`tiny ${m.uses ? "" : "t-coin"}`}>{m.uses ? t(`Used by ${m.uses}`, `${m.uses} me use`, `${m.uses} में उपयोग`) : t("Unused since 2 Dec", "2 Dec se use nahi", "2 दिस. से अप्रयुक्त")}</span>
                <span className="lang-chips">
                  <span className="lchip" aria-label={t("English alt written", "English alt likha", "अंग्रेज़ी alt")}>
                    EN
                  </span>
                  <span className={`lchip ${m.hg ? "" : "missing"}`} aria-label={m.hg ? t("Hinglish alt written", "Hinglish alt likha", "हिंग्लिश alt") : t("Hinglish alt missing", "Hinglish alt nahi", "हिंग्लिश alt नहीं")}>
                    {m.hg ? "HG" : t("HG missing", "HG nahi", "HG नहीं")}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <Drawer
        open={mdraw === "open"}
        onClose={() => setMdraw("closed")}
        title={cur.name}
        footer={
          <>
            <Gate mod="review" need="full" twoStep className="btn dang" onClick={() => setBlock(true)}>
              <Ban />
              {t("Block (two people)", "Block (do log)", "ब्लॉक (दो लोग)")}
            </Gate>
            <span className="grow" />
            <Gate mod="content" className="btn">
              <Archive />
              {t("Retire", "Retire", "हटाएँ")}
            </Gate>
          </>
        }
      >
        <div className="col g14">
          <span className="fig-mat big">
            <img src={cur.src} width={cur.w} height={cur.h} alt={t("Two overlapping circles in a box: a Venn diagram of two sets", "Box me do overlapping circle: do sets ka Venn diagram", "दो वृत्त: वेन आरेख")} />
          </span>
          <div className="tiny faint num">
            {cur.w} × {cur.h} · {cur.kb} KB · WebP 1600 + 800 · {t("checked by signature, re-encoded in a sandbox", "signature se jaancha, sandbox me re-encode", "सैंडबॉक्स में")}
          </div>
          <div className="field">
            <label htmlFor="alt-en">{t("Alt text · English (base)", "Alt text · English (base)", "Alt · अंग्रेज़ी")}</label>
            <textarea id="alt-en" className="textarea" defaultValue="Two overlapping circles in a box: a Venn diagram of two sets with a shared middle." />
          </div>
          <div className="field">
            <label htmlFor="alt-hg">{t("Alt text · Hinglish (required before use)", "Alt text · Hinglish (use se pehle zaroori)", "Alt · हिंग्लिश (ज़रूरी)")}</label>
            <textarea id="alt-hg" className="textarea bad" placeholder={t("Write what the picture shows that matters for the question", "Likho picture me sawaal ke liye kya zaroori hai", "चित्र में क्या ज़रूरी है")} />
            <span className="err">{t("Missing: this picture cannot be used in a Hinglish item yet.", "Nahi hai: Hinglish item me abhi use nahi ho sakti.", "अभी हिंग्लिश में उपयोग नहीं।")}</span>
          </div>
          <div className="field">
            <span className="label">{t("Reference for a bundle", "Bundle ke liye reference", "बंडल संदर्भ")}</span>
            <div className="row g8">
              <code className="mono tiny ref-code">"media": "9f2c41e7…b03d"</code>
              <button className="btn sm" onClick={() => toast(t("Copied", "Copy hua", "कॉपी हुआ"))}>
                <Copy />
                {t("Copy", "Copy", "कॉपी")}
              </button>
            </div>
          </div>
          <div className="col g6">
            <span className="label">{t("Used by 3", "3 me use", "3 में उपयोग")}</span>
            {["apt/venn-two-clubs · v3 · live", "apt/venn-overlap-count · v1 · draft", "dbms/sets-and-joins · v2 · live"].map((u) => (
              <Link key={u} to="adm-content-item" className="link small">
                {u}
              </Link>
            ))}
          </div>
        </div>
      </Drawer>
      <FourEyes open={block} onClose={() => setBlock(false)} title={t("Block this picture?", "Ye picture block karein?", "यह चित्र ब्लॉक करें?")} what={t("venn-two-sets.webp is hidden from 3 items, its source hash goes on the block list and the CDN copy is purged.", "venn-two-sets.webp 3 items se chhupegi, uska source hash block list me jaayega aur CDN copy hategi.", "3 आइटम से छिपेगा।")} needs={t("a second Content reviewer or the Owner", "doosra Content reviewer ya Owner", "दूसरा समीक्षक")} />
    </section>
  );
}

function ApprovalsTab() {
  const t = useT();
  const toast = useToast();
  const reqs = [
    {
      what: t("Remove for good: dsa/pair-sum-old (retired 2 Sep)", "Hamesha ke liye hatao: dsa/pair-sum-old (2 Sep se retired)", "हमेशा के लिए हटाएँ"),
      who: "Aditi Rao",
      mine: false,
      why: t("Statement copied from a book by mistake; originality takedown.", "Galti se kitaab se copy hua statement; originality takedown.", "मौलिकता हटाना।"),
      when: "28 Nov, 16:20",
      exp: t("expires in 6 days", "6 din me khatam", "6 दिन में समाप्त"),
      note: t("Account created by the requester", "Account requester ne banaya", "खाता अनुरोधकर्ता ने बनाया"),
    },
    {
      what: t("Block picture: venn-two-sets.webp (3 uses)", "Picture block: venn-two-sets.webp (3 use)", "चित्र ब्लॉक"),
      who: t("You", "Aap", "आप"),
      mine: true,
      why: t("The circles match a textbook figure too closely.", "Circles ek textbook figure se bahut milte hain.", "पाठ्यपुस्तक से मिलता।"),
      when: "29 Nov, 09:05",
      exp: t("expires in 7 days", "7 din me khatam", "7 दिन में समाप्त"),
      note: "",
    },
  ];
  return (
    <section className="col g12">
      <p className="small muted">{t("Removing an item for good and blocking a picture need a second person. The person who asked cannot approve; approvers need two-step sign-in and an account older than 7 days.", "Item ko hamesha ke liye hatana aur picture block karna doosre insaan se hota hai. Maangne wala approve nahi kar sakta; approver ko two-step sign-in aur 7 din se purana account chahiye.", "दूसरा व्यक्ति ज़रूरी।")}</p>
      {reqs.map((r) => (
        <article key={r.what} className="card ca-req">
          <div className="card-b col g8">
            <div className="row wrap g8">
              <Stamp className="t-coin" aria-hidden="true" />
              <b className="grow">{r.what}</b>
              <Badge tone="coin">{r.exp}</Badge>
            </div>
            <div className="ca-meta small">
              <span>
                {t("Asked by", "Kisne maanga", "अनुरोधकर्ता")}: <b>{r.who}</b> · {r.when}
              </span>
              {r.note && <span className="tiny faint">{r.note}</span>}
            </div>
            <blockquote className="ca-why small">{r.why}</blockquote>
          </div>
          <div className="card-f">
            {r.mine ? (
              <button className="btn" onClick={() => toast(t("Request withdrawn · logged", "Request wapas · log hua", "अनुरोध वापस"))}>
                <Undo2 />
                {t("Withdraw", "Wapas lo", "वापस लें")}
              </button>
            ) : (
              <>
                <button className="btn ghost" onClick={() => toast(t("Declined · logged", "Mana kiya · log hua", "अस्वीकार"))}>
                  {t("Decline", "Mana karo", "अस्वीकार")}
                </button>
                <Gate mod="review" need="full" twoStep className="btn pri" onClick={() => toast(t("Approved · the item is now a tombstone", "Approve · item ab tombstone", "स्वीकृत"))}>
                  <CircleCheck />
                  {t("Approve removal", "Hatana approve karo", "हटाना स्वीकारें")}
                </Gate>
              </>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

export function AdmContent() {
  const t = useT();
  const [tab, setTab] = useVariant("ctab", "items");
  const [cst] = useVariant("cst", "ok");
  const none = cst === "first";
  const [fs, setFs] = useState("");
  const [vis, setVis] = useState(false);
  const totp = useTotp();
  return (
    <div className="col g16">
      <AdmHead
        title={t("Content", "Content", "सामग्री")}
        sub={t("Every problem, quiz and lesson on your practice site", "Aapki practice site ka har problem, quiz aur lesson", "हर प्रश्न, क्विज़ और पाठ")}
        actions={
          <>
            <Gate mod="content" className="btn" onClick={() => setTab("upload")}>
              <Upload />
              {t("Upload a bundle", "Bundle upload", "बंडल अपलोड")}
            </Gate>
            <Gate mod="content" className="btn pri" onClick={() => navigate("adm-content-item")}>
              <Plus />
              {t("New item", "Naya item", "नया आइटम")}
            </Gate>
          </>
        }
      />
      {!totp && (
        <div className="banner coin">
          <KeyRound />
          <span className="small grow">{t("Turn on two-step sign-in in Account settings to publish, review, remove or export. You can still read and edit drafts.", "Publish, review, hatana ya export ke liye Account settings me two-step sign-in chalu karo. Padhna aur draft edit karna chalta rahega.", "प्रकाशन के लिए दो-चरण साइन-इन चालू करें।")}</span>
          <button className="btn sm">{t("Turn it on", "Chalu karo", "चालू करें")}</button>
        </div>
      )}
      <FigureStrip
        value={fs}
        onChange={setFs}
        items={[
          ["all", none ? "0" : "1,284", t("Total", "Kul", "कुल")],
          ["live", none ? "0" : "1,102", t("Live", "Live", "लाइव")],
          ["waiting", none ? "0" : "37", t("Drafts waiting", "Draft ruke", "प्रतीक्षा में")],
          ["unpub", none ? "0" : "12", t("Unpublished", "Unpublished", "अप्रकाशित")],
          ["retired", none ? "0" : "9", t("Retired", "Retired", "हटाए")],
          ["review", none ? "0" : "14", t("Needs review", "Review chahiye", "समीक्षा चाहिए")],
        ]}
      />
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "items", label: t("Items", "Items", "आइटम") },
          { id: "upload", label: t("Bulk upload", "Bulk upload", "थोक अपलोड") },
          { id: "media", label: t("Media", "Media", "मीडिया") },
          { id: "approvals", label: t("Approvals", "Approvals", "मंज़ूरी"), count: 2 },
        ]}
      />
      {tab === "items" && <ItemsTab onUpload={() => setTab("upload")} />}
      {tab === "upload" && <UploadTab openVisuals={() => setVis(true)} />}
      {tab === "media" && <MediaTab />}
      {tab === "approvals" && <ApprovalsTab />}
      <VisualPreview open={vis} onClose={() => setVis(false)} />
    </div>
  );
}

/* ---------------- the reviewer's visual preview (F2 §3.7.3) ---------------- */

function VisualPreview({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  const [w, setW] = useState("desk");
  const [code, setCode] = useState<CodeLang>("C++");
  // The reviewer's caption language is local to this drawer: one control (the player's own EN | HG is hidden), and
  // it never writes the learner's reading-language preference (parikshaa.learn.text).
  const [cap, setCap] = useState<TextLang>("en");
  const doc = DOCS.stack;
  return (
    <Drawer open={open} onClose={onClose} title={t("Visuals · Valid brackets v4", "Visuals · Valid brackets v4", "दृश्य · v4")} className="wide">
      <div className="col g16 vp">
        <div className="row wrap g8">
          <Seg
            label={t("Width", "Chaudai", "चौड़ाई")}
            value={w}
            onChange={setW}
            items={[
              { id: "desk", label: t("Computer", "Computer", "कंप्यूटर"), icon: <Monitor /> },
              { id: "phone", label: t("Phone 390", "Phone 390", "फ़ोन 390"), icon: <Smartphone /> },
            ]}
          />
          <Seg
            label={t("Code language", "Code ki bhasha", "कोड की भाषा")}
            value={code}
            onChange={setCode}
            items={[
              { id: "C++", label: "C++" },
              { id: "Java", label: "Java" },
              { id: "Python", label: "Python" },
            ]}
          />
          <Seg
            label={t("Caption language", "Caption ki bhasha", "कैप्शन की भाषा")}
            value={cap}
            onChange={setCap}
            items={[
              { id: "en", label: "EN", aria: "EN: English" },
              { id: "hi-Latn", label: "HG", aria: "HG: Hinglish" },
            ]}
          />
        </div>
        <div className={`vp-frame vp-${w}`}>
          <DryRun doc={doc} codeLang={code} codeOpen cap={cap} />
        </div>
        <section className="col g8">
          <span className="h3">{t("Trace report", "Trace report", "ट्रेस रिपोर्ट")}</span>
          <ul className="vp-facts small">
            <li>
              <CircleCheck className="t-tick" aria-hidden="true" />
              {t("Traced test samples-1: the reference's output matches the sample (true)", "Traced test samples-1: reference ka output sample se milta hai (true)", "आउटपुट मेल खाता")}
            </li>
            <li>
              <CircleCheck className="t-tick" aria-hidden="true" />
              {t(`${doc.report.hits} steps hit, ${doc.report.kept} kept · harness viz-harness@1 · no warnings`, `${doc.report.hits} kadam, ${doc.report.kept} rakhe · harness viz-harness@1 · koi warning nahi`, "कोई चेतावनी नहीं")}
            </li>
            <li>
              <CircleCheck className="t-tick" aria-hidden="true" />
              {t("Captions in English and Hinglish; numbers and code the same in both", "Captions English aur Hinglish dono me; number aur code dono me same", "दोनों भाषाओं में")}
            </li>
          </ul>
        </section>
        <section className="col g8">
          <span className="h3">{t("Every frame", "Har frame", "हर फ़्रेम")}</span>
          <div className="frames vp-sheet">
            {doc.frames.map((f, k) => (
              <div key={k} className="frame">
                <span className="tiny faint">
                  {k + 1} · {f.step}
                </span>
                <div className="vp-mini paper-grid">
                  <DryStage doc={doc} frame={f} lang="en" still />
                </div>
                <p className="tiny" lang="en">
                  <b>EN</b> {f.caption.en}
                </p>
                <p className="tiny" lang="en-IN">
                  <b>HG</b> {f.caption["hi-Latn"]}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="col g8">
          <span className="h3">{t("Code sync: each step's line in every language", "Code sync: har kadam ki line har bhasha me", "कोड सिंक")}</span>
          <div className="tbl-wrap" tabIndex={0} role="region" aria-label={t("Code sync", "Code sync", "कोड सिंक")}>
            <table className="tbl dense">
              <thead>
                <tr>
                  <th scope="col">{t("Step", "Kadam", "चरण")}</th>
                  {(["C++", "Java", "Python"] as CodeLang[]).map((l) => (
                    <th key={l} scope="col">
                      {l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.keys(doc.code["C++"].lines).map((st) => (
                  <tr key={st}>
                    <td className="mono tiny">{st}</td>
                    {(["C++", "Java", "Python"] as CodeLang[]).map((l) => {
                      const n = doc.code[l].lines[st];
                      return (
                        <td key={l} className="mono tiny">
                          <b>{n}</b> <span className="faint">{doc.code[l].src.split("\n")[n - 1]?.trim()}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Drawer>
  );
}

/* ---------------- item page ---------------- */

const GATES: [string, boolean, string][] = [
  ["schema", true, "content-format v1.1"],
  ["rules", true, "34 tests ≥ 20 for L1 · 3 hints"],
  ["language", true, "EN base + HG · numbers and code match · links on the allow-list"],
  ["runner", true, "4 languages · 34/34 · slowest 0.21 s of 1 s"],
  ["visual", true, "1 dry run traced from Python · stdout matches samples-1"],
  ["time-limit", true, "O(n²) brute: TLE on test 31 as planned"],
  ["mutation", true, "97% of mutants killed (needs 95%)"],
];

function EditTab() {
  const t = useT();
  const toast = useToast();
  const [mode, setMode] = useVariant("cedit", "form");
  const [lang, setLang] = useVariant("celang", "en");
  const hg = lang === "hg";
  return (
    <section className="card">
      <div className="card-h ed-bar">
        <Seg
          label={t("Editor", "Editor", "संपादक")}
          value={mode}
          onChange={setMode}
          items={[
            { id: "form", label: t("Form", "Form", "फ़ॉर्म"), icon: <PenLine /> },
            { id: "json", label: "JSON", icon: <FileJson /> },
          ]}
        />
        {mode === "form" && (
          <Seg
            label={t("Language you are editing", "Kis bhasha ko edit kar rahe", "किस भाषा का संपादन")}
            value={lang}
            onChange={setLang}
            items={[
              { id: "en", label: t("English (base)", "English (base)", "अंग्रेज़ी (मूल)") },
              { id: "hg", label: "Hinglish" },
            ]}
          />
        )}
        <span className="grow" />
        <button className="btn sm" onClick={() => toast(t("Checks: 0 errors, 1 warning (sentence 2 is 31 words)", "Checks: 0 error, 1 warning (vakya 2 me 31 shabd)", "जाँच: 0 त्रुटि"))}>
          <ClipboardCheck />
          {t("Check", "Check", "जाँचें")}
        </button>
        <Gate mod="content" className="btn sm pri" onClick={() => toast(t("Draft v5 saved: every check passed", "Draft v5 save: saare checks pass", "मसौदा v5 सहेजा"))}>
          <Save />
          {t("Save draft", "Draft save", "मसौदा सहेजें")}
        </Gate>
      </div>
      {mode === "form" ? (
        <div className="card-b col g14">
          {hg && (
            <div className="banner pen">
              <Languages />
              <span className="small">{t("Hinglish mirrors the English base: numbers, code and examples must stay the same (checked on save, L4–L6).", "Hinglish English base ka aaina hai: number, code aur examples same rahein (save par jaanch, L4–L6).", "हिंग्लिश मूल का दर्पण है।")}</span>
            </div>
          )}
          <div className="field">
            <label htmlFor="ce-title">{t("Title", "Title", "शीर्षक")}</label>
            <input id="ce-title" className="input" defaultValue="Valid brackets" key={`t-${lang}`} />
          </div>
          <div className="field">
            <label htmlFor="ce-stmt">{t("Statement (Markdown)", "Statement (Markdown)", "प्रश्न (Markdown)")}</label>
            <textarea
              id="ce-stmt"
              key={`s-${lang}`}
              className="textarea mono md-ed mid"
              defaultValue={
                hg
                  ? "Ek string di hai jisme sirf ()[]{} hain. Agar har kholne wala bracket usi kism ke bracket se sahi kram me band hota hai to true print karo, warna false.\n\nKhaali string valid maani jaati hai."
                  : "Given a string made of the characters ()[]{}, print true if every opening bracket is closed by the same type of bracket in the right order, else false.\n\nAn empty string counts as valid."
              }
            />
          </div>
          <div className="field">
            <label htmlFor="ce-ed">{t("Editorial (Markdown, shown after solving)", "Editorial (Markdown, solve ke baad dikhta)", "हल (हल करने के बाद)")}</label>
            <textarea id="ce-ed" key={`e-${lang}`} className="textarea mono md-ed short" defaultValue={hg ? "## Idea\nHar kholne wala bracket stack par jaata hai...\n\n[[visual:stack-run]]" : "## Idea\nPush every opening bracket on a stack...\n\n[[visual:stack-run]]"} />
            <span className="help">{t("[[visual:stack-run]] is the dry run; its captions are edited with the visual, not here.", "[[visual:stack-run]] dry run hai; uske captions visual ke saath badalte hain, yahan nahi.", "ड्राई रन का कैप्शन यहाँ नहीं।")}</span>
          </div>
          <div className="grid-3">
            {[1, 2, 3].map((n) => (
              <div className="field" key={n}>
                <label htmlFor={`ce-h${n}`}>
                  {t("Hint", "Hint", "संकेत")} {n}
                </label>
                <input id={`ce-h${n}`} className="input" key={`h${n}-${lang}`} defaultValue={n === 1 ? (hg ? "Aakhri khula bracket pehle band hota hai." : "The last bracket opened is the first to close.") : ""} />
              </div>
            ))}
          </div>
          <p className="tiny faint">{t("Tests, solutions, generators, limits and visuals are edited in the JSON tab.", "Tests, solutions, generators, limits aur visuals JSON tab me edit hote hain.", "बाकी JSON टैब में।")}</p>
        </div>
      ) : (
        <div className="card-b col g8">
          <textarea
            className="textarea mono json-ed"
            spellCheck={false}
            aria-label={t("Item JSON", "Item JSON", "आइटम JSON")}
            defaultValue={`{\n  "schema": "parikshaa.content/dsa-problem@1",\n  "slug": "valid-brackets",\n  "version": 4,\n  "text_language": "en",\n  "title": "Valid brackets",\n  "level": "L1",\n  "translations": {\n    "hi-Latn": { "title": "Valid brackets", "statement": "Ek string di hai…" }\n  },\n  "visuals": [{ "id": "stack-run", "data": { "schema": "parikshaa.visual/trace@1" } }],\n  "test_plan": { "basic": 6, "edge": 8, "corner": 6, "hard": 8, "long": 6 }\n}`}
          />
          <div className="row g8">
            <button className="btn sm">{t("Format", "Format", "फ़ॉर्मैट")}</button>
            <span className="tiny faint">{t("Parses: switching to Form is allowed", "Parse hota hai: Form par ja sakte ho", "पार्स होता है")}</span>
          </div>
        </div>
      )}
    </section>
  );
}

function TestsTab() {
  const t = useT();
  const groups: [string, number, number, string, string, boolean][] = [
    ["basic", 6, 2, "n = 6", "true", true],
    ["edge", 8, 0, "empty string", "true", true],
    ["corner", 6, 0, "99,999 × '('", "false", true],
    ["hard", 8, 0, "1 · 10⁵ mixed", "true", true],
    ["long", 6, 0, "1 · 10⁵ nested", "true", true],
  ];
  return (
    <section className="card">
      <div className="card-h">
        <ListChecks className="ic" />
        <span className="h3">{t("34 tests · L1 needs at least 20", "34 tests · L1 ko kam se kam 20", "34 टेस्ट · L1 को 20")}</span>
        <span className="grow" />
        <Badge tone="tick" icon={<CircleCheck />}>
          {t("Enough", "Kaafi", "पर्याप्त")}
        </Badge>
      </div>
      <div className="tbl-wrap" tabIndex={0} role="region" aria-label={t("Test coverage", "Test coverage", "टेस्ट कवरेज")}>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">{t("Group", "Group", "समूह")}</th>
              <th scope="col" className="r">
                {t("Tests", "Tests", "टेस्ट")}
              </th>
              <th scope="col" className="r">
                {t("Shown", "Dikhte", "दिखते")}
              </th>
              <th scope="col">{t("Largest input", "Sabse bada input", "सबसे बड़ा इनपुट")}</th>
              <th scope="col">{t("Brute held", "Brute ruka", "ब्रूट रुका")}</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(([g, n, shown, big, , brute]) => (
              <tr key={g}>
                <td>
                  <span className="gate-w">{g}</span>
                </td>
                <td className="r num">{n}</td>
                <td className="r num">{shown}</td>
                <td className="mono tiny">{big}</td>
                <td>{brute ? <CircleCheck className="t-tick" aria-label={t("yes", "haan", "हाँ")} /> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="card-b ci-tests">
        <summary className="small">{t("corner · test 19: first 2 KB", "corner · test 19: pehle 2 KB", "पहले 2 KB")}</summary>
        <pre className="ex-b mt8" tabIndex={0}>{"(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((…\n\nexpected: false"}</pre>
      </details>
    </section>
  );
}

function VersionsTab() {
  const t = useT();
  const [cmp] = useVariant("ccmp", "off");
  const vs: [string, string, string, string, string, string, string][] = [
    ["v4", "a3f9c210", t("Console edit", "Console edit", "कंसोल"), "Kabir", "29 Nov 10:02", t("passed · 1 warning", "pass · 1 warning", "पास"), "—"],
    ["v3", "71be04dd", "dsa-cp-s3-batch-1.zip", "Riya", "18 Nov", t("passed", "pass", "पास"), "18 Nov →"],
    ["v2", "0c94e1a7", "dsa-cp-s3-batch-1.zip", "Riya", "2 Nov", t("passed", "pass", "पास"), "2–18 Nov"],
    ["v1", "e5d2203b", "starter.zip", "Aditi", "1 Nov", t("passed", "pass", "पास"), "1–2 Nov"],
  ];
  return (
    <section className="col g12">
      <section className="card">
        <div className="tbl-wrap" tabIndex={0} role="region" aria-label={t("Versions", "Versions", "संस्करण")}>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Ver</th>
                <th scope="col">Hash</th>
                <th scope="col">{t("Source", "Source", "स्रोत")}</th>
                <th scope="col">{t("By · when", "Kisne · kab", "किसने · कब")}</th>
                <th scope="col">{t("Checks", "Checks", "जाँच")}</th>
                <th scope="col">{t("Live", "Live", "लाइव")}</th>
                <th>
                  <span className="sr-only">{t("Actions", "Kaam", "कार्य")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {vs.map(([v, h, src, by, when, ck, live]) => (
                <tr key={v}>
                  <td>
                    <b>{v}</b>
                    {v === "v4" && <span className="tiny faint"> · {t("waiting", "ruka", "प्रतीक्षा")}</span>}
                  </td>
                  <td className="mono tiny">{h}</td>
                  <td className="small">{src}</td>
                  <td className="small">
                    {by} · <span className="faint">{when}</span>
                  </td>
                  <td className="small">{ck}</td>
                  <td className="small">{live}</td>
                  <td>
                    <span className="row g4">
                      <button className="btn sm ghost">{t("View", "Dekho", "देखें")}</button>
                      {v !== "v4" && (
                        <Gate mod="review" need="full" twoStep className="btn sm ghost">
                          <History />
                          {t("Roll back…", "Wapas jao…", "वापस…")}
                        </Gate>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {cmp === "on" && (
        <section className="card">
          <div className="card-h">
            <GitCompare className="ic" />
            <span className="h3">{t("Compare v3 → v4: 2 paths changed", "v3 → v4: 2 path badle", "v3 → v4: 2 बदलाव")}</span>
          </div>
          <div className="card-b col g8">
            <span className="mono tiny faint">/statement</span>
            <pre className="diff" tabIndex={0}>
              <span className="d-del">− Given a string of brackets, print true if it is balanced.</span>
              {"\n"}
              <span className="d-add">+ Given a string made of the characters ()[]{"{}"}, print true if every opening bracket is closed by the same type of bracket in the right order, else false.</span>
            </pre>
            <span className="mono tiny faint">/translations/hi-Latn/statement</span>
            <pre className="diff" tabIndex={0}>
              <span className="d-add">+ Ek string di hai jisme sirf ()[]{"{}"} hain…</span>
            </pre>
          </div>
        </section>
      )}
    </section>
  );
}

/** The item page when it cannot show the item: loading, error, or no item at this address (F4 §3.11). */
function ItemState({ st, retry }: { st: string; retry: () => void }) {
  const t = useT();
  const back = (
    <Link to="adm-content" className="link tiny">
      ← {t("Content", "Content", "सामग्री")}
    </Link>
  );
  if (st === "loading")
    return (
      <div className="col g16" aria-busy="true">
        {back}
        <span className="tiny faint">{t("Loading the item…", "Item load ho raha hai…", "आइटम लोड हो रहा है…")}</span>
        <Skel w="40%" h={26} />
        <Skel w="60%" h={14} />
        <section className="card pad col g10">
          {[90, 70, 84, 60, 76].map((w, i) => (
            <Skel key={i} w={`${w}%`} h={14} />
          ))}
        </section>
      </div>
    );
  if (st === "error")
    return (
      <div className="col g16">
        {back}
        <div className="banner red" role="alert">
          <CircleX />
          <span className="small grow">
            {t("Could not load dsa/valid-brackets: the server did not answer in time. Nothing was changed; your draft is saved.", "dsa/valid-brackets load nahi hua: server time par nahi bola. Kuch nahi badla; aapka draft save hai.", "आइटम लोड नहीं हुआ। कुछ नहीं बदला।")}
            <span className="tiny faint mono"> · ref 7KQ2-511</span>
          </span>
          <button className="btn sm" onClick={retry}>
            <RotateCw />
            {t("Try again", "Phir koshish", "फिर कोशिश")}
          </button>
        </div>
      </div>
    );
  return (
    <div className="col g16">
      {back}
      <section className="card">
        <Empty
          title={t("No item at this address", "Is address par koi item nahi", "इस पते पर कोई आइटम नहीं")}
          body={t("dsa/valid-brackets-2 was never made here, or it was removed for good after a second person approved.", "dsa/valid-brackets-2 yahan kabhi bana nahi, ya doosre insaan ki manzoori ke baad hamesha ke liye hata.", "यह आइटम यहाँ नहीं है।")}
          action={
            <Link to="adm-content" className="btn pri">
              {t("Back to Content", "Content par wapas", "सामग्री पर वापस")}
            </Link>
          }
        />
      </section>
    </div>
  );
}

export function AdmContentItem() {
  const [cist, setCist] = useVariant("cist", "ok");
  if (cist === "loading" || cist === "error" || cist === "missing") return <ItemState st={cist} retry={() => setCist("ok")} />;
  return <ItemPage />;
}

function ItemPage() {
  const t = useT();
  const toast = useToast();
  const [tab, setTab] = useVariant("citem", "overview");
  const [vd, setVd] = useVariant("vdraw", "closed");
  const [rd, setRd] = useVariant("crd", "none");
  const [removal, setRemoval] = useState(false);
  // Preview language: local to the console, so a reviewer's look never changes their own Learn reading language.
  const [plang, setPlang] = useState<TextLang>("en");
  const totp = useTotp();
  const doc = DOCS.stack;
  return (
    <div className="col g16">
      <div className="ed-head">
        <div className="grow" style={{ minWidth: 0 }}>
          <Link to="adm-content" className="link tiny">
            ← {t("Content", "Content", "सामग्री")}
          </Link>
          <h1 className="h2" style={{ fontSize: 22 }}>
            Valid brackets
          </h1>
          <div className="row wrap g6 mt4 ci-meta">
            <StateBadge st="waiting" />
            <span className="tiny">{t("DSA problem", "DSA problem", "DSA प्रश्न")}</span>
            <span className="tiny">· {t("Free", "Free", "फ़्री")} ·</span>
            <Level n={2} short />
            <span className="tiny mono faint">dsa/valid-brackets</span>
            <span className="tiny mono">v4 · live v3</span>
            <span className="tiny faint">{t("edited by Kabir at 10:02", "Kabir ne 10:02 par badla", "कबीर ने बदला")}</span>
          </div>
        </div>
        <div className="row wrap g8">
          <Gate mod="content" className="btn" onClick={() => setTab("edit")}>
            <PenLine />
            {t("Edit", "Edit", "संपादित")}
          </Gate>
          <Gate mod="review" need="full" twoStep className="btn pri" onClick={() => toast(t("Approved and published v4 · 2 audit entries", "v4 approve aur publish · 2 audit entries", "v4 प्रकाशित"))}>
            <Send />
            {t("Approve and publish v4", "Approve karke v4 publish", "स्वीकारें और v4 प्रकाशित")}
          </Gate>
          <RowMenu
            items={[
              { label: t("Duplicate", "Duplicate", "प्रतिलिपि"), icon: <Copy /> },
              { label: t("Export JSON", "JSON export", "JSON निर्यात"), icon: <FileJson /> },
              { label: t("Roll back…", "Wapas jao…", "वापस…"), icon: <History />, onClick: () => setTab("versions") },
              { label: t("Unpublish…", "Unpublish…", "अप्रकाशित…"), icon: <EyeOff />, onClick: () => setRd("unpublish") },
              { label: t("Retire…", "Retire…", "हटाएँ…"), icon: <Archive />, danger: true, onClick: () => setRd("retire") },
              { label: t("Request removal…", "Hatane ki request…", "हटाने का अनुरोध…"), icon: <Trash2 />, danger: true, onClick: () => setRemoval(true) },
            ]}
          />
        </div>
      </div>
      {!totp && (
        <div className="banner coin">
          <KeyRound />
          <span className="small grow">{t("Publishing needs two-step sign-in. Turn it on in Account settings; you can still edit and save drafts.", "Publish ke liye two-step sign-in chahiye. Account settings me chalu karo; draft edit aur save chalta rahega.", "प्रकाशन के लिए दो-चरण साइन-इन चाहिए।")}</span>
          <button className="btn sm">{t("Turn it on", "Chalu karo", "चालू करें")}</button>
        </div>
      )}
      <div className="banner pen">
        <Info />
        <span className="small grow">{t("v4 is waiting: published v3 is what learners see.", "v4 ruka hua hai: learners published v3 dekhte hain.", "v4 प्रतीक्षा में; लर्नर v3 देखते हैं।")}</span>
        <button className="link small" onClick={() => setTab("versions")}>
          {t("Compare", "Tulna", "तुलना")}
        </button>
      </div>
      <div className="banner coin">
        <TriangleAlert />
        <span className="small grow">{t("Review: sampled. A reviewer reads the preview and the tests before v4 goes live.", "Review: sample me aaya. v4 live hone se pehle reviewer preview aur tests padhta hai.", "समीक्षा: नमूने में।")}</span>
      </div>
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "overview", label: t("Overview", "Overview", "सारांश") },
          { id: "edit", label: t("Edit", "Edit", "संपादन") },
          { id: "preview", label: t("Preview", "Preview", "पूर्वावलोकन") },
          { id: "tests", label: t("Tests", "Tests", "टेस्ट"), count: 34 },
          { id: "versions", label: t("Versions", "Versions", "संस्करण"), count: 4 },
          { id: "activity", label: t("Activity", "Activity", "गतिविधि") },
        ]}
      />
      {tab === "overview" && (
        <div className="ci-over">
          <FigureStrip
            items={[
              ["subs", "8,412", t("Submissions", "Submissions", "सबमिशन")],
              ["solved", "1,906", t("Solved by", "Solve kiya", "हल किया")],
              ["tracks", "2", t("In tracks", "Tracks me", "ट्रैक में")],
              ["warn", "1", t("Warnings", "Warnings", "चेतावनी")],
            ]}
          />
          <section className="card">
            <div className="card-h">
              <ClipboardCheck className="ic" />
              <span className="h3">{t("Checks on v4", "v4 ke checks", "v4 की जाँच")}</span>
              <span className="grow" />
              <span className="tiny faint">GATES_VERSION 3</span>
            </div>
            <ul className="gate-list">
              {GATES.map(([g, ok, note]) => (
                <li key={g}>
                  {ok ? <CircleCheck className="t-tick" aria-label={t("passed", "pass", "पास")} /> : <CircleX className="t-red" aria-label={t("failed", "fail", "विफल")} />}
                  <span className="gate-w">{g}</span>
                  <span className="small muted grow">{note}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="ci-cols">
            <section className="card">
              <div className="card-h">
                <Play className="ic" />
                <span className="h3">{t("Dry run (1)", "Dry run (1)", "ड्राई रन (1)")}</span>
                <span className="grow" />
                <button className="btn sm" onClick={() => setVd("open")}>
                  {t("Preview visuals (1)", "Visuals dekho (1)", "दृश्य देखें (1)")}
                </button>
              </div>
              <div className="card-b row g10 wrap">
                {[0, 2, doc.frames.length - 1].map((k) => (
                  <div key={k} className="vp-mini paper-grid small">
                    <DryStage doc={doc} frame={doc.frames[k]} lang="en" still />
                  </div>
                ))}
              </div>
            </section>
            <section className="card">
              <div className="card-h">
                <Languages className="ic" />
                <span className="h3">{t("Languages and places", "Bhasha aur jagah", "भाषा और जगह")}</span>
              </div>
              <div className="card-b col g10 small">
                <span className="row g8">
                  <LangChips langs={["EN", "HG"]} />
                  <span className="muted">{t("English is the base; Hinglish read in full (sampled item)", "English base; Hinglish poora padha (sample item)", "अंग्रेज़ी मूल")}</span>
                </span>
                <span>DSA + CP › S5 › {t("Stack and queue", "Stack aur queue", "स्टैक")} · {t("position 4", "position 4", "स्थान 4")}</span>
                <span>{t("Practice › Stacks track", "Abhyas › Stacks track", "अभ्यास › स्टैक")}</span>
                <span className="muted">{t("1,906 learners solved it, so Retire keeps their history; removing it for good needs a second person after retiring.", "1,906 learners ne solve kiya, isliye Retire unki history rakhta hai; hamesha ke liye hatana retire ke baad doosre insaan se hota hai.", "इतिहास बचा रहता है।")}</span>
              </div>
            </section>
          </div>
        </div>
      )}
      {tab === "edit" && <EditTab />}
      {tab === "preview" && (
        <section className="card ci-prev">
          <div className="card-h">
            <Eye className="ic" />
            <span className="h3">{t("What learners will see in v4", "v4 me learner kya dekhenge", "v4 में लर्नर क्या देखेंगे")}</span>
            <span className="grow" />
            <Seg
              label={t("Preview language", "Preview ki bhasha", "पूर्वावलोकन की भाषा")}
              value={plang}
              onChange={setPlang}
              items={[
                { id: "en", label: "EN", aria: "EN: English" },
                { id: "hi-Latn", label: "HG", aria: "HG: Hinglish" },
              ]}
            />
          </div>
          <div className="card-b col g12">
            <PreviewText lang={plang} />
            <div className="ci-divider">
              <Lock aria-hidden="true" />
              {t("Shown after solving", "Solve karne ke baad dikhta", "हल करने के बाद")}
            </div>
            <DryRun doc={doc} cap={plang} />
          </div>
        </section>
      )}
      {tab === "tests" && <TestsTab />}
      {tab === "versions" && <VersionsTab />}
      {tab === "activity" && (
        <section className="card">
          <ul className="act-list">
            {[
              ["29 Nov 10:02", "Kabir", t("saved draft v4 (Console edit)", "draft v4 save kiya (Console edit)", "v4 सहेजा"), "v4 · a3f9c210"],
              ["28 Nov 18:40", "Neha", t("hid the dry run for a typo, then showed it again", "typo ke liye dry run chhupaya, phir dikhaya", "छिपाया, फिर दिखाया"), "v3"],
              ["18 Nov 11:12", "Meera Iyer", t("approved and published v3", "v3 approve aur publish kiya", "v3 प्रकाशित"), "v3 · 71be04dd"],
              ["2 Nov 09:30", "Meera Iyer", t("published v2", "v2 publish kiya", "v2 प्रकाशित"), "v2 · 0c94e1a7"],
            ].map(([w, who, what, v]) => (
              <li key={w}>
                <Activity aria-hidden="true" />
                <span className="grow small">
                  <b>{who}</b> {what}
                </span>
                <span className="mono tiny faint">{v}</span>
                <span className="tiny faint">{w}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <VisualPreview open={vd === "open"} onClose={() => setVd("closed")} />
      <ReasonDialog
        open={rd === "retire" || rd === "unpublish"}
        onClose={() => setRd("none")}
        title={rd === "retire" ? t("Retire Valid brackets?", "Valid brackets retire karein?", "हटाएँ?") : t("Unpublish Valid brackets?", "Valid brackets unpublish karein?", "अप्रकाशित करें?")}
        what={
          rd === "retire"
            ? t("It stops showing on Learn and leaves its 2 tracks. The address dsa/valid-brackets stays taken; Restore brings it back.", "Learn par dikhna band, 2 tracks se hatega. Address dsa/valid-brackets wahi rahega; Restore se wapas.", "लर्न से हटेगा।")
            : t("It stops showing on Learn but keeps its place in its tracks, so Republish puts it back where it was.", "Learn par dikhna band, par tracks me jagah bani rehti, isliye Republish wahi wapas laata hai.", "जगह बनी रहती है।")
        }
        who={t("1,906 learners keep their submissions, notes, coins and streaks.", "1,906 learners ke submissions, notes, coins aur streak bache rehte hain.", "सीखने वालों का सब बचा।")}
        confirm={rd === "retire" ? t("Retire", "Retire", "हटाएँ") : t("Unpublish", "Unpublish", "अप्रकाशित")}
        danger={rd === "retire"}
        done={t("Done · logged with your reason", "Ho gaya · wajah ke saath log", "हो गया · लॉग")}
      />
      <FourEyes open={removal} onClose={() => setRemoval(false)} title={t("Ask to remove this item for good?", "Is item ko hamesha ke liye hatane ki request?", "हमेशा के लिए हटाने का अनुरोध?")} what={t("Retire it first. After a second person approves within 7 days, every version's text becomes a 'removed' placeholder; rows stay for learners' history.", "Pehle retire karo. Doosre insaan ke 7 din me approve karne par har version ka text 'removed' placeholder ban jaata; learners ki history ke liye rows bani rehti.", "पहले हटाएँ, फिर दूसरी मंज़ूरी।")} needs={t("a second Content reviewer or the Owner", "doosra Content reviewer ya Owner", "दूसरा समीक्षक")} />
    </div>
  );
}

function PreviewText({ lang }: { lang: TextLang }) {
  const tc = (en: string, hg: string) => (lang === "en" ? en : hg);
  return (
    <div className="prose" lang={langAttr(lang)}>
      <h2 className="h2">Valid brackets</h2>
      <p>{tc("Given a string made of the characters ()[]{}, print true if every opening bracket is closed by the same type of bracket in the right order, else false.", "Ek string di hai jisme sirf ()[]{} hain. Agar har kholne wala bracket usi kism ke bracket se sahi kram me band hota hai to true print karo, warna false.")}</p>
      <p>{tc("An empty string counts as valid.", "Khaali string valid maani jaati hai.")}</p>
      <pre className="ex-b">{"Input   ([]{})\nOutput  true"}</pre>
      <p className="small muted">
        <b>{tc("Hint 1", "Hint 1")}:</b> {tc("The last bracket opened is the first to close.", "Aakhri khula bracket pehle band hota hai.")}
      </p>
    </div>
  );
}
