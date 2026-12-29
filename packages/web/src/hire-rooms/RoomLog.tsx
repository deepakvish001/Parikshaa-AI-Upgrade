import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { passedOf, RUN_SAYS, type RoomEntry } from "@parikshaa/brand/room-log";
import { Button } from "../hire/kit.tsx";
import { roomError, type RoomError } from "./client.ts";
import { Mark } from "./icons.tsx";
import { cx, Failed } from "./room-kit.tsx";

/**
 * What the code printed, and the chat, in an interview with people (mock `live-you`). Each is seen by the candidate and
 * the panel alike, and each says so.
 */

const MAX_MESSAGE = 1_000;
const who = (entry: RoomEntry) => (entry.mine ? "You" : entry.name);
const seconds = (ms: number) => `${(ms / 1000).toFixed(ms < 995 ? 2 : 1)} s`;

/** Under the code: the last run, whoever ran it, and what the next one is to read. */
export function Output({ last, runs, busy, failed, input, sql, tests, onInput }: { readonly last: RoomEntry | null; readonly runs: boolean | null; readonly busy: boolean; readonly failed: RoomError | null; readonly input: string; readonly sql: boolean; /** How many the company gave: with no input of one's own, it is these that run. */ readonly tests: number; readonly onInput: (input: string) => void }) {
  const [asks, setAsks] = useState(input !== "");
  const box = useId();
  const run = last?.run ?? null;
  const each = run?.tests ?? null;
  const good = each === null ? run?.outcome === "ran" : each.every((t) => t.passed);
  return (
    <section className="hj-box hr-fill hr-output" aria-label={tests > 0 ? "Tests" : "Output"}>
      <div className="hj-bh">
        <h2>{tests > 0 ? "Tests" : "Output"}</h2>
        <span className="hj-grow" />
        {runs === false ? null : (
          <Button size="s" aria-expanded={asks} aria-controls={box} onClick={() => setAsks(!asks)}>
            {sql ? "Tables" : "Input"}
          </Button>
        )}
      </div>
      <div className="hr-scroll" tabIndex={0} role="group" aria-label="What the code printed">
        <div id={box} hidden={!asks || runs === false} className="hr-input">
          <label>
            {sql ? "SQL that makes the tables your query reads" : "What your program reads as its input"}
            {tests > 0 ? ". Leave it empty to run the tests." : ""}
            <textarea rows={3} maxLength={10_000} value={input} spellCheck={false} onChange={(event) => onInput(event.target.value)} />
          </label>
        </div>
        {failed === null ? null : <Failed error={failed} />}
        {/* Said aloud: that it is running, and how it ended. */}
        <p className={cx("hr-ran", run !== null && !good && !busy && "hr-bad")} role="status">
          {busy ? "Running…" : runs === false ? "Code cannot be run here. Talk the panel through it." : run === null ? (tests > 0 ? "Run your code to see each test here." : "Run your code to see what it prints here.") : `${each === null ? RUN_SAYS[run.outcome] : passedOf(each)}.`}
          {busy || run === null ? null : (
            <span className="hj-mut">
              {" "}
              Run by {last!.mine ? "you" : last!.name}
              {run.timeMs === null ? "" : `, ${seconds(run.timeMs)}`}
            </span>
          )}
        </p>
        {busy || run === null ? null : (
          <>
            {run.input === "" ? null : (
              <div>
                <p className="hj-mut">With this input</p>
                <pre>{run.input}</pre>
              </div>
            )}
            {each === null ? null : (
              <ol className="hr-tests">
                {each.map((t, i) => (
                  <li key={i}>
                    <span className={t.passed ? "hr-good" : "hr-bad"}>
                      <Mark name={t.passed ? "circle-check" : "circle-x"} />
                    </span>
                    <span>Test {i + 1}</span>
                    <code>{t.input}</code>
                    <span className="hj-mut">{t.passed ? "Pass" : t.outcome !== "ran" ? RUN_SAYS[t.outcome] : `got ${t.output.trim() || "nothing"}, want ${t.expected.trim() || "nothing"}`}</span>
                  </li>
                ))}
              </ol>
            )}
            {each !== null ? null : run.output === "" ? run.outcome === "ran" ? <p className="hj-mut">It printed nothing.</p> : null : <pre>{run.output}</pre>}
            {run.errors === "" ? null : (
              <pre className="hr-bad" aria-label="Errors">
                {run.errors}
              </pre>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/** Beside the room. The words not sent yet stay with the room, so closing it loses none. */
export function Chat({ entries, words, onWords, send, onClose }: { readonly entries: readonly RoomEntry[]; readonly words: string; readonly onWords: (words: string) => void; readonly send: (text: string) => Promise<unknown>; readonly onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<RoomError | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const said = entries.filter((e) => e.text !== null);
  // Before the page is painted: whoever opened it is already in the field.
  useLayoutEffect(() => field.current?.focus(), []);
  useEffect(() => {
    if (end.current !== null) end.current.scrollTop = end.current.scrollHeight;
  }, [said.length]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy || words.trim() === "") return;
    setBusy(true);
    setFailed(null);
    try {
      await send(words);
      onWords("");
    } catch (caught) {
      setFailed(roomError(caught));
    }
    setBusy(false);
  }
  return (
    <aside className="hj-box hr-fill hr-chat" aria-label="Chat" onKeyDown={(event) => event.key === "Escape" && onClose()}>
      <div className="hj-bh">
        <h2>Chat</h2>
        <span className="hj-grow" />
        <button type="button" className="hj-ib" aria-label="Close the chat" onClick={onClose}>
          <Mark name="x" />
        </button>
      </div>
      <div className="hr-scroll" ref={end} tabIndex={0} role="log" aria-label="Messages">
        <p className="hj-mut hr-kept">You and the panel read this. It is kept with your interview.</p>
        <ul className="hr-talk">
          {said.map((e) => (
            <li key={e.seq} className={cx(e.mine && "hr-me")}>
              <span className={e.mine ? "hj-vh" : "hj-mut"}>{who(e)}</span>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </div>
      {failed === null ? null : <Failed error={failed} />}
      <form onSubmit={(event) => void submit(event)}>
        <input ref={field} aria-label="Message" placeholder="Message everyone" autoComplete="off" maxLength={MAX_MESSAGE} value={words} onChange={(event) => onWords(event.target.value)} />
        <Button look="primary" type="submit" busy={busy}>
          Send
        </Button>
      </form>
    </aside>
  );
}
