import { useState } from "react";
import { usePreferences } from "../i18n.tsx";
import { inSeb, wayInOf, type WayIn } from "./seb.ts";
import "./guide.css";

/**
 * What a candidate sees where a test opens only in Safe Exam Browser (row
 * 108): what it is, how to open the test in it, and, as plainly, what it does
 * and does not do (M6). For an invitation, an attempt, and a company's test
 * from the applicant's own page: `enter` asks the server for their way in,
 * or `code`, an invitation's, is enough.
 * English and Hindi; the page's other languages read the English.
 */

const DOWNLOAD = "https://safeexambrowser.org/download_en.html";

const WORDS = {
  en: {
    title: "This test opens in Safe Exam Browser",
    what: "It is a free program that shows only the test until you finish.",
    waiting: "Your time has not started.",
    running: "Your time is running.",
    again: "This test was opened again somewhere else",
    againNote: "Close Safe Exam Browser, then open the test from where you started. Your saved answers are there.",
    step1: "Install Safe Exam Browser from its own site, on Windows, a Mac or an iPad.",
    get: "Go to the download page",
    step2: "Close what you are working on, and save it.",
    step3: "Come back here and press Open. Your browser may ask whether it may open the program: say yes.",
    open: "Open the test",
    opening: "Making your way in…",
    opened: "Nothing opened? Download the file below, then double-click it.",
    file: "Download the file",
    once: "It works once, for 15 minutes. After that, press Open the test again.",
    failed: "That did not work. Check your connection and try again.",
    unfit: "Safe Exam Browser does not run on this device. Open this page on a Windows computer, a Mac or an iPad. If you have none, write to whoever invited you: do not wait for the last day.",
    does: "What it does while the test is open",
    doesList: ["Keeps the test in full screen and other programs away.", "Stops screenshots, and copying to or from other programs.", "Does not run inside a virtual machine or a remote session."],
    not: "What it does not do",
    notList: [
      "It does not send us your files, and it ends when you close it. You may close it at any time: your saved answers stay, and the clock goes on.",
      "It cannot tell what is on another device, or who is in the room.",
      "No program stops everything. We do not say that it finds every hidden window, and nothing it notes decides your result by itself.",
    ],
  },
  hi: {
    title: "यह टेस्ट Safe Exam Browser में खुलता है",
    what: "यह एक मुफ़्त प्रोग्राम है, जो टेस्ट पूरा होने तक सिर्फ़ टेस्ट दिखाता है।",
    waiting: "आपका समय अभी शुरू नहीं हुआ है।",
    running: "आपका समय चल रहा है।",
    again: "यह टेस्ट कहीं और दोबारा खोला गया",
    againNote: "Safe Exam Browser बंद करें, फिर टेस्ट वहीं से खोलें जहाँ से शुरू किया था। आपके सहेजे हुए जवाब वहीं हैं।",
    step1: "Safe Exam Browser उसकी अपनी साइट से इंस्टॉल करें: Windows, Mac या iPad पर।",
    get: "डाउनलोड पेज पर जाएँ",
    step2: "जो काम खुला है उसे सहेजकर बंद कर दें।",
    step3: "यहाँ लौटकर टेस्ट खोलें दबाएँ। ब्राउज़र पूछे कि प्रोग्राम खोलना है या नहीं, तो हाँ कहें।",
    open: "टेस्ट खोलें",
    opening: "आपका रास्ता बन रहा है…",
    opened: "कुछ नहीं खुला? नीचे से फ़ाइल डाउनलोड करें और उस पर दो बार क्लिक करें।",
    file: "फ़ाइल डाउनलोड करें",
    once: "यह एक बार, 15 मिनट तक काम करता है। उसके बाद टेस्ट खोलें फिर से दबाएँ।",
    failed: "यह नहीं हो पाया। कनेक्शन देखकर फिर कोशिश करें।",
    unfit: "Safe Exam Browser इस डिवाइस पर नहीं चलता। यह पेज Windows कंप्यूटर, Mac या iPad पर खोलें। इनमें से कुछ न हो तो जिसने बुलाया है उसे लिखें, आख़िरी दिन का इंतज़ार न करें।",
    does: "टेस्ट खुला रहने तक यह क्या करता है",
    doesList: ["टेस्ट को पूरी स्क्रीन पर रखता है और दूसरे प्रोग्राम दूर।", "स्क्रीनशॉट, और दूसरे प्रोग्राम से कॉपी करना रोकता है।", "वर्चुअल मशीन या रिमोट सेशन में नहीं चलता।"],
    not: "यह क्या नहीं करता",
    notList: [
      "यह हमें आपकी फ़ाइलें नहीं भेजता, और बंद करते ही ख़त्म हो जाता है। आप इसे कभी भी बंद कर सकते हैं: सहेजे हुए जवाब रहते हैं, और घड़ी चलती रहती है।",
      "किसी दूसरे डिवाइस पर क्या है या कमरे में कौन है, यह नहीं बता सकता।",
      "कोई प्रोग्राम सब कुछ नहीं रोकता। हम यह नहीं कहते कि यह हर छिपी विंडो ढूँढ लेता है, और इसकी कोई बात अपने आप आपका नतीजा तय नहीं करती।",
    ],
  },
} as const;

/** iPads say they are Macs, which is as well: both can. */
const fits = (agent: string): boolean => /Windows NT|Macintosh|iPad/.test(agent);

export default function SafeBrowserGuide({ code = "", clock, enter = () => wayInOf(code), agent = navigator.userAgent, go = (url) => window.location.assign(url) }: { readonly code?: string; /** Whether their time runs; not given, it is not said. */ readonly clock?: "waiting" | "running"; readonly enter?: () => Promise<WayIn>; readonly agent?: string; readonly go?: (url: string) => void }) {
  const { language } = usePreferences();
  const w = WORDS[language === "hi" ? "hi" : "en"];
  const [way, setWay] = useState<WayIn | null>(null);
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");

  if (inSeb()) {
    return (
      <section className="gate-card seb-guide" aria-labelledby="seb-title">
        <h1 id="seb-title">{w.again}</h1>
        <p>{w.againNote}</p>
      </section>
    );
  }
  const open = async () => {
    setState("busy");
    try {
      const made = await enter();
      setWay(made);
      setState("ready");
      go(made.open);
    } catch {
      setState("failed");
    }
  };
  return (
    <section className="gate-card seb-guide" aria-labelledby="seb-title">
      <h1 id="seb-title">{w.title}</h1>
      <p>
        {w.what} {clock === undefined ? null : <strong>{w[clock]}</strong>}
      </p>
      {fits(agent) ? (
        <>
          <ol>
            <li>
              {w.step1}{" "}
              <a href={DOWNLOAD} target="_blank" rel="noopener noreferrer">
                {w.get}
              </a>
            </li>
            <li>{w.step2}</li>
            <li>{w.step3}</li>
          </ol>
          <button type="button" disabled={state === "busy"} onClick={() => void open()}>
            {state === "busy" ? w.opening : w.open}
          </button>
          {state === "failed" ? (
            <p className="error" role="alert">
              {w.failed}
            </p>
          ) : null}
          {way === null ? null : (
            <p role="status">
              {w.opened}{" "}
              <a href={way.file} download>
                {w.file}
              </a>
              . {w.once}
            </p>
          )}
        </>
      ) : (
        <p className="seb-unfit" role="alert">
          {w.unfit}
        </p>
      )}
      <h2>{w.does}</h2>
      <ul>
        {w.doesList.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <h2>{w.not}</h2>
      <ul>
        {w.notList.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </section>
  );
}
