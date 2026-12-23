import { useId, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import type { ReportKind, ReportTopic } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { AccountApi } from "./api-account.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { fill } from "./text.ts";
import { hereAsNext, learnKey, Offline, useLearnData, useOnline, useSettings } from "./data.tsx";
import { Flag } from "./icons.tsx";
import { TOPIC, TOPICS_OF } from "./report-words.ts";
import { screenOn } from "./screen-on.ts";
import "./learn-help.css";

/**
 * "Report a problem" on a problem, a lesson and the help page, while the `reportProblem` feature is on; on a problem and
 * a lesson it takes the place of the mail link. Lane E's (docs/learn/launch/tp-all/SEAM.md).
 *
 * The form keeps one key while it is open, so a second press or a retry is the same report (`POST /reports`). What was
 * typed stays when sending fails; the browser's name goes only when the learner leaves its box ticked.
 */
const W = {
  open: "Report a problem",
  title: "Report a problem",
  about: "About: {title}",
  what: "What is wrong?",
  tell: "Tell us what happened",
  tellHint: "What you did, what you expected and what you saw. Please leave out passwords.",
  device: "Send my browser's name too (for example, Chrome on Windows)",
  cancel: "Cancel",
  send: "Send report",
  sending: "Sending…",
  sent: "Thank you. We got your report.",
  sentBody: "We read every one. Our reply comes under My reports.",
  sentBodyBare: "We read every one.",
  mine: "Open my reports",
  done: "Done",
  short: "Say a little more: at least 10 characters.",
  many: "You have sent a few just now. Try again in a few minutes.",
  full: "You have many reports waiting already. We will answer those first.",
  gone: "This page has moved, so we could not attach it. Reload and try again.",
  failed: "That did not go through. What you wrote is still here; try again.",
} as const;

const MIN = 10;
const MAX = 4000;
const newKey = (): string => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `form-${Date.now()}-${Math.random().toString(36).slice(2)}`);
const trouble = (error: unknown): string => {
  if (!(error instanceof ApiError)) return W.failed;
  return error.status === 429 ? W.many : error.code === "limit_reached" ? W.full : error.status === 404 ? W.gone : error.status === 422 ? W.short : W.failed;
};

export function ReportProblem({ kind, slug, title, className = "ln-btn ln-btn-ghost ln-btn-sm" }: { readonly kind: ReportKind; readonly slug?: string; readonly title?: string; readonly className?: string }) {
  const { go, site } = useLearn();
  const { signedIn } = useLearnData();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={className}
        {...(signedIn ? { "aria-haspopup": "dialog" as const } : {})}
        onClick={() => {
          if (signedIn) setOpen(true);
          else {
            const next = hereAsNext(site);
            go(next === null ? "signin" : `signin?next=${encodeURIComponent(next)}`);
          }
        }}
      >
        <Flag aria-hidden="true" />
        {W.open}
      </button>
      {open ? <ReportForm kind={kind} {...(slug === undefined ? {} : { slug })} {...(title === undefined ? {} : { title })} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function ReportForm({ kind, slug, title, onClose }: { readonly kind: ReportKind; readonly slug?: string; readonly title?: string; readonly onClose: () => void }) {
  const { site } = useLearn();
  const { client } = useLearnData();
  const config = useSettings();
  const online = useOnline();
  const queryClient = useQueryClient();
  const id = useId();
  const [key] = useState(newKey);
  const [topic, setTopic] = useState<ReportTopic>(TOPICS_OF[kind][0]);
  const [body, setBody] = useState("");
  const [device, setDevice] = useState(true);
  const [short, setShort] = useState(false);
  const text = useRef<HTMLTextAreaElement>(null);
  const send = useMutation({
    mutationFn: () => new AccountApi(client).sendReport({ key, kind, ...(slug === undefined ? {} : { slug }), topic, body: body.trim(), device }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: learnKey(site, "reports") }),
  });
  const listed = screenOn(config, "reports");
  if (send.isSuccess) {
    return (
      <Dialog label={W.title} onClose={onClose} className="le-dialog">
        <div className="le-form" role="status">
          <h2 className="ln-h3">{W.sent}</h2>
          <p>{listed ? W.sentBody : W.sentBodyBare}</p>
        </div>
        <div className="le-actions">
          {listed ? (
            <ScreenLink to={`reports/${send.data.id}`} className="ln-btn" onFollow={onClose}>
              {W.mine}
            </ScreenLink>
          ) : null}
          <button type="button" className="ln-btn ln-btn-pri" onClick={onClose}>
            {W.done}
          </button>
        </div>
      </Dialog>
    );
  }
  return (
    // A press outside never loses what was typed.
    <Dialog label={W.title} onClose={onClose} className="le-dialog" dismissable={body.trim() === "" && !send.isPending} initialFocus={text}>
      <form
        className="le-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (send.isPending) return;
          if (body.trim().length < MIN) {
            setShort(true);
            text.current?.focus();
            return;
          }
          send.mutate();
        }}
      >
        <h2 className="ln-h3">{W.title}</h2>
        {title === undefined ? null : <p className="ln-faint le-break">{fill(W.about, { title })}</p>}
        {online ? null : <Offline />}
        <fieldset className="le-topics">
          <legend>{W.what}</legend>
          {TOPICS_OF[kind].map((it) => (
            <label key={it} className="le-topic">
              <input type="radio" name={`${id}-topic`} checked={topic === it} onChange={() => setTopic(it)} />
              <span>{TOPIC[it]}</span>
            </label>
          ))}
        </fieldset>
        <label className="ln-field">
          <span>{W.tell}</span>
          <textarea
            ref={text}
            className="ln-input"
            rows={5}
            maxLength={MAX}
            required
            value={body}
            aria-describedby={`${id}-hint`}
            aria-invalid={short}
            onChange={(event) => {
              setBody(event.target.value);
              setShort(false);
            }}
          />
        </label>
        <p id={`${id}-hint`} className={short ? "le-bad" : "ln-faint le-note"} {...(short ? { role: "alert" as const } : {})}>
          {short ? W.short : W.tellHint}
        </p>
        <label className="le-check">
          <input type="checkbox" checked={device} onChange={(event) => setDevice(event.target.checked)} />
          <span>{W.device}</span>
        </label>
        {send.isError ? (
          <p className="ln-notice ln-notice-error" role="alert">
            {trouble(send.error)}
          </p>
        ) : null}
        <div className="le-actions">
          <button type="button" className="ln-btn" onClick={onClose} disabled={send.isPending}>
            {W.cancel}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={!online || send.isPending}>
            {send.isPending ? W.sending : W.send}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
