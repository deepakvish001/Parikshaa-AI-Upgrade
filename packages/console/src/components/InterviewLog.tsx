import { useCallback, useState, type FormEvent } from "react";
import { Play } from "lucide-react";
import { RUN_SAYS, useRoomLog } from "@parikshaa/brand/room-log";
import type { ConsoleClient } from "../api.ts";
import { failure } from "./Interviews.tsx";
import "./InterviewLog.css";

/**
 * What is run and said in an applicant's interview, for its panel (docs/HIRE-V2.md §10 B25): the candidate sees the same.
 * Once the interview is over it is read only.
 */
export default function InterviewLog({ client, id, live }: { readonly client: ConsoleClient; readonly id: string; readonly live: boolean }) {
  const read = useCallback((after: number) => client.interviewLog(id, after), [client, id]);
  const { entries, runs, lost, put } = useRoomLog(read, live);
  const [input, setInput] = useState("");
  const [words, setWords] = useState("");
  const [busy, setBusy] = useState<"run" | "say" | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);

  async function act(what: "run" | "say", ask: () => ReturnType<ConsoleClient["runInterviewCode"]>, done: () => void = () => undefined) {
    setBusy(what);
    setWrong(null);
    try {
      put(await ask());
      done();
    } catch (error) {
      setWrong(failure(error));
    }
    setBusy(null);
  }
  const say = (event: FormEvent) => {
    event.preventDefault();
    if (busy === null && words.trim() !== "") void act("say", () => client.writeInInterview(id, words), () => setWords(""));
  };
  if (!live && runs !== null && entries.length === 0) return null;

  return (
    <section className="interview-log" aria-label="Runs and chat">
      <h3>Runs and chat</h3>
      <p className="notice">{live ? "The candidate sees every run and message. They are kept with the interview." : "Kept with the interview."}</p>
      <div className="entries" role="log" tabIndex={0} aria-label="What was run and said">
        {entries.length === 0 ? <p className="notice">{lost ? "This did not load. Trying again." : runs === null ? "Loading…" : "Nothing yet."}</p> : null}
        <ul>
          {entries.map((e) => (
            <li key={e.seq}>
              <p className="notice">
                {e.mine ? "You" : e.name} · {new Date(e.at).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" })}
              </p>
              {e.run === null ? (
                <p className="said">{e.text}</p>
              ) : (
                <>
                  <p>
                    {RUN_SAYS[e.run.outcome]}
                    {e.run.timeMs === null ? "" : ` (${e.run.timeMs} ms)`}
                  </p>
                  {e.run.input === "" ? null : <pre aria-label="Input">{e.run.input}</pre>}
                  {e.run.output === "" ? null : <pre aria-label="Output">{e.run.output}</pre>}
                  {e.run.errors === "" ? null : <pre aria-label="Errors">{e.run.errors}</pre>}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      {lost && entries.length > 0 ? <p className="notice" role="status">New runs and messages are not coming through. Trying again.</p> : null}
      {wrong === null ? null : (
        <p className="error" role="alert">
          {wrong}
        </p>
      )}
      {live ? (
        <div className="room-grid">
          <form onSubmit={say}>
            <label className="field">
              Message to the candidate
              <input value={words} maxLength={1000} autoComplete="off" onChange={(e) => setWords(e.target.value)} />
            </label>
            <button type="submit" className="quiet" disabled={busy !== null || words.trim() === ""}>
              Send
            </button>
          </form>
          {runs === true ? (
            <div>
              <label className="field">
                Input for the candidate's code
                <textarea className="mono" rows={2} value={input} maxLength={10_000} onChange={(e) => setInput(e.target.value)} />
              </label>
              <button type="button" className="quiet" disabled={busy !== null} onClick={() => void act("run", () => client.runInterviewCode(id, input))}>
                <Play aria-hidden="true" />
                {busy === "run" ? "Running…" : "Run their code"}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
