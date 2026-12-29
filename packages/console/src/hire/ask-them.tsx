import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MessageCircleQuestion } from "lucide-react";
import type { Application, Integrity, Questions } from "./hire-api.ts";
import { Area, Ask, Box, Btn, dayTime, Note, Pick, useAct, useHire, wordsOf } from "./hire-kit.tsx";
import { MIN_NOTE } from "./decide-kit.tsx";
import "./ask-them.css";

/**
 * Asking the applicant, who has a day to answer in words at /my. They read only the question, so it says neither what
 * was seen nor how. No answer is not a sign by itself.
 */

const MOST = 5;
const MAX = 500;
const WROTE = "How did you write your code in the test? Tell us in your own words, from the first line to the last.";
const PLACE = "Where did you take the test, and was anyone with you?";
const BESIDE = "Did you use anything besides the test's page while you took it? Tell us what, and why.";
const DEVICE = "Which computer or phone did you use for the test, and did you change it on the way?";
const HELPED = "Did someone help you with your application? Tell us who, and how.";
/** A fair way to ask about each sign, to begin from. */
const BEGIN: Readonly<Record<string, string>> = {
  pasted: WROTE, code_large_paste: WROTE, paste_refused: WROTE, drop_refused: WROTE, typing_burst: WROTE, very_fast: WROTE, similar_code: WROTE, claim_not_shown: WROTE,
  many_faces: PLACE, voice: PLACE, no_face: PLACE, face_turned: PLACE, camera_off: PLACE, camera_covered: PLACE, photos_stopped: PLACE, phone_covered: PLACE, phone_lost: PLACE,
  left_tab: BESIDE, left_full_screen: BESIDE, second_screen: BESIDE, stopped_sharing: BESIDE, devtools: BESIDE, devtools_keys: BESIDE, print_screen: BESIDE, phone_used: BESIDE, ai_paste: BESIDE, ai_away: BESIDE,
  same_device: DEVICE, two_devices: DEVICE, device_changed: DEVICE, device_cloned: DEVICE, virtual_camera: DEVICE,
  same_phone: HELPED, same_resume: HELPED, resume_injection: HELPED, keyword_stuffing: HELPED,
};
const ANY = "Tell us how you worked through the test, in your own words.";
const beginning = (code: string): string => BEGIN[code] ?? ANY;

export default function InTheirWords({ a, i }: { a: Application; i: Integrity }) {
  const { api } = useHire();
  const [asking, setAsking] = useState(false);
  const key = ["hire", "questions", a.id];
  const query = useQuery({ queryKey: key, queryFn: () => api.questions(a.id) });
  const all = query.data ?? [];
  const first = a.name.split(" ")[0]!;
  const waiting = all.some((q) => q.state === "waiting");
  const may = a.status === "active" && query.isSuccess && !waiting && all.length < MOST;
  if (all.length === 0 && a.status !== "active") return null;
  return (
    <Box title="In their words">
      <div className="hr-pad hr-stack">
        {query.error === null ? null : <Note tone="bad">{wordsOf(query.error)}</Note>}
        {all.length === 0 ? <p className="hr-sub">Ask {first} how it came about. They have 24 hours to answer, and see nothing of the signs.</p> : <Asked all={all} />}
        {may ? (
          <Btn small icon={MessageCircleQuestion} onClick={() => setAsking(true)}>
            {all.length === 0 ? "Ask a question" : "Ask another question"}
          </Btn>
        ) : null}
      </div>
      {asking ? <AskThem a={a} i={i} onClose={() => setAsking(false)} /> : null}
    </Box>
  );
}

const Asked = ({ all }: { all: Questions }) => (
  <ul className="hd-asks">
    {all.map((q) => (
      <li key={q.id}>
        <b>{q.question}</b>
        {q.answer !== null ? (
          <p className="hr-sub hd-said">"{q.answer}"</p>
        ) : (
          <p className="hr-sub">{q.state === "waiting" ? `They have been asked, and can answer until ${dayTime(q.answerBy)}.` : `No answer came by ${dayTime(q.answerBy)}. That is no sign by itself.`}</p>
        )}
        <p className="hr-mut hr-sm">
          Asked by {q.askedBy}, {dayTime(q.askedAt)}
          {q.answeredAt === null ? "" : `. Answered ${dayTime(q.answeredAt)}`}
        </p>
      </li>
    ))}
  </ul>
);

function AskThem({ a, i, onClose }: { a: Application; i: Integrity; onClose: () => void }) {
  const { api } = useHire();
  // Two signs of one kind are asked about once.
  const signs = i.reasons.filter((r, n) => r.counts && i.reasons.findIndex((x) => x.code === r.code) === n);
  const [code, setCode] = useState(signs[0]?.code ?? "");
  const [question, setQuestion] = useState(beginning(code));
  const ask = useAct(() => api.ask(a.id, { question: question.trim(), code: code === "" ? null : code }), { said: `Sent. ${a.name.split(" ")[0]} has 24 hours to answer.`, quiet: true, then: onClose });
  const ready = question.trim().length >= MIN_NOTE && question.trim().length <= MAX;
  return (
    <Ask
      title={`Ask ${a.name}`}
      onClose={onClose}
      onSubmit={() => ready && ask.mutate(undefined)}
      foot={
        <>
          <span className="hr-grow" />
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn type="submit" kind="main" busy={ask.isPending} disabled={!ready}>
            Send the question
          </Btn>
        </>
      }
    >
      {signs.length === 0 ? null : (
        <Pick
          label="About, for your team only"
          value={code}
          options={[...signs.map((s) => [s.code, s.detail] as const), ["", "Something else"] as const]}
          onPick={(next) => {
            // Their own words are not written over.
            if (question === beginning(code)) setQuestion(beginning(next));
            setCode(next);
          }}
        />
      )}
      <Area label="Your question" rows={4} maxLength={MAX} value={question} onText={setQuestion} hint="They read only this. Leave out what was seen, how, and what you make of it." />
      <p className="hr-sub">They get a mail that a question waits, and answer it signed in, within 24 hours. No answer is no sign by itself. You get a mail when there is something to read.</p>
      {ask.error === null ? null : <Note tone="bad">{wordsOf(ask.error)}</Note>}
    </Ask>
  );
}
