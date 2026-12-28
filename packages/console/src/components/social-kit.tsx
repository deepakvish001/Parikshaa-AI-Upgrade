import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import { ConsoleError } from "../api.ts";
import type { LearnSocialApi, StaffSocialSettings } from "../learn-social-api.ts";
import { waitsOnTwoStep, type Allowed } from "./content-kit.tsx";
import { Banner, SkeletonRows } from "./kit.tsx";
import "./learn-social.css";

/** What the Leaderboard and the Moderation pages share (lane B): who may be here, their settings, and a step with its reason. */

export const failed = (error: unknown, fallback: string) => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);
export const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
export const REASON_MIN = 10;

/** The page, or why this account cannot open it yet: every part of it is a moderator's, signed in with two steps. */
export function ModeratorOnly({ allowed, children }: { readonly allowed: Allowed; readonly children: ReactNode }) {
  if (allowed === "yes") return children;
  if (waitsOnTwoStep(allowed)) {
    return (
      <Banner tone="warning" title={allowed === "sign-in-again" ? "This page needs a sign-in with your code" : "This page needs two-step sign-in"}>
        {allowed === "sign-in-again" ? "This sign-in did not use your authenticator app. Sign out and sign in again with a code" : "Turn on two-step sign-in in Account settings"} to read what
        learners wrote and to act on it.
      </Banner>
    );
  }
  return (
    <Banner tone="warning" title={allowed === "email" ? "Confirm your email address first" : "Only a Moderator or the Owner opens this page"}>
      {allowed === "email" ? "Open the link we sent to it, then come back." : "Ask the Owner for the Moderator role."}
    </Banner>
  );
}

export function LoadFailed({ error, what, onRetry }: { readonly error: unknown; readonly what: string; readonly onRetry: () => void }) {
  return (
    <div className="lb-failed">
      <p className="error" role="alert">
        {failed(error, `${what} could not be read.`)} Nothing is lost.
      </p>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export const useSocialSettings = (api: LearnSocialApi) => useQuery({ queryKey: ["practice", "social", "settings"], queryFn: () => api.settings(), retry: false });

/** The settings of one page: the smallest group on the leaderboard, or who may write and the house rules in a discussion. Whether either is on at all is in Learn settings. */
export function SettingsCard({ api, part }: { readonly api: LearnSocialApi; readonly part: "leaderboard" | "discussion" }) {
  const settings = useSocialSettings(api);
  if (settings.isError) return <LoadFailed error={settings.error} what="The settings" onRetry={() => void settings.refetch()} />;
  if (settings.data === undefined) return <SkeletonRows rows={2} columns={2} label="Loading the settings…" />;
  return <SettingsForm key={settings.data.version} api={api} part={part} saved={settings.data} />;
}

function SettingsForm({ api, part, saved }: { readonly api: LearnSocialApi; readonly part: "leaderboard" | "discussion"; readonly saved: StaffSocialSettings }) {
  const id = useId();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState({ minMembers: String(saved.minMembers), readOnly: saved.readOnly, houseRules: saved.houseRules });
  const [said, setSaid] = useState<string | null>(null);
  const min = Number(draft.minMembers);
  const wrong = part === "leaderboard" && (!Number.isInteger(min) || min < 3 || min > 1000) ? "A whole number from 3 to 1000." : null;
  const changed = min !== saved.minMembers || draft.readOnly !== saved.readOnly || draft.houseRules !== saved.houseRules;
  const save = useMutation({
    mutationFn: () => api.saveSettings({ minMembers: min, readOnly: draft.readOnly, houseRules: draft.houseRules }, saved.version),
    onSuccess: () => {
      setSaid("Saved.");
      return queryClient.invalidateQueries({ queryKey: ["practice", "social", "settings"] });
    },
  });
  const on = part === "leaderboard" ? saved.leaderboardOn : saved.discussionOn;
  return (
    <form
      className="lb-settings"
      aria-label="Settings"
      onSubmit={(event) => {
        event.preventDefault();
        if (wrong === null) save.mutate();
      }}
    >
      <p className="lb-state">
        <span className={on ? "pill tone-ok" : "pill"}>{on ? "On" : "Off"}</span>{" "}
        {on
          ? part === "leaderboard"
            ? saved.pageOn
              ? "Learners see it on its own page, Leaderboard."
              : "Learners cannot open it yet: its screen, Leaderboard, is off. The Owner turns it on under Site settings, Learn settings, Screens."
            : "Learners see it on problems and lessons."
          : `Learners do not see it. The Owner turns it on under Site settings, Learn settings, Features.`}
      </p>
      {part === "leaderboard" ? (
        <div className="field">
          <label htmlFor={`${id}-min`}>Name nobody until this many learners have joined</label>
          <input id={`${id}-min`} type="number" min={3} max={1000} value={draft.minMembers} aria-describedby={`${id}-min-note`} aria-invalid={wrong === null ? undefined : true} onChange={(e) => setDraft({ ...draft, minMembers: e.target.value })} />
          <p className="notice" id={`${id}-min-note`}>
            {wrong ?? "In a small group a board name is easy to guess. Until then each learner sees only their own points."}
          </p>
        </div>
      ) : (
        <>
          <div className="field">
            <label className="check">
              <input type="checkbox" checked={draft.readOnly} aria-describedby={`${id}-ro`} onChange={(e) => setDraft({ ...draft, readOnly: e.target.checked })} /> Read only
            </label>
            <p className="notice" id={`${id}-ro`}>
              Threads stay on the page, and nobody can write. For when no moderator is there.
            </p>
          </div>
          <div className="field">
            <label htmlFor={`${id}-rules`}>House rules</label>
            <textarea id={`${id}-rules`} rows={3} maxLength={600} value={draft.houseRules} aria-describedby={`${id}-rules-note`} onChange={(e) => setDraft({ ...draft, houseRules: e.target.value })} />
            <p className="notice" id={`${id}-rules-note`}>
              Folded above the place to write, as plain text. Empty: not shown.
            </p>
          </div>
        </>
      )}
      {save.isError ? (
        <p className="error" role="alert">
          {failed(save.error, "The settings were not saved.")}
        </p>
      ) : null}
      <div className="row">
        <button type="submit" disabled={!changed || wrong !== null || save.isPending}>
          {save.isPending ? "Saving…" : "Save settings"}
        </button>
        <span className="notice" role="status">
          {said !== null && !changed ? said : ""}
        </span>
      </div>
    </form>
  );
}

/** A step that needs its reason in words the learner may read. `extra`: something more to choose, above the reason. */
export function ReasonDialog({ title, what, button, extra, run, onClose }: { readonly title: string; readonly what: string; readonly button: string; readonly extra?: ReactNode; readonly run: (reason: string) => Promise<unknown>; readonly onClose: (done: boolean) => void }) {
  const id = useId();
  const [why, setWhy] = useState("");
  const short = why.trim().length < REASON_MIN;
  const step = useMutation({ mutationFn: () => run(why.trim()), onSuccess: () => onClose(true) });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!short) step.mutate();
  };
  return (
    <Dialog label={title} onClose={() => onClose(false)} dismissable={!step.isPending}>
      <form className="lb-dialog" onSubmit={submit}>
        <h2 className="dialog-title">{title}</h2>
        <p>{what}</p>
        {extra}
        <label htmlFor={`${id}-why`}>Reason, which the learner reads</label>
        <textarea id={`${id}-why`} rows={3} maxLength={300} value={why} aria-describedby={`${id}-note`} onChange={(e) => setWhy(e.target.value)} />
        <span id={`${id}-note`} className="notice">
          {short ? `At least ${REASON_MIN} characters.` : "Say it plainly and kindly."}
        </span>
        {step.isError ? (
          <p className="error" role="alert">
            {failed(step.error, "That did not work.")} Nothing changed; try again.
          </p>
        ) : null}
        <div className="row">
          <button type="submit" disabled={short || step.isPending}>
            {step.isPending ? "Working…" : button}
          </button>
          <button type="button" className="secondary" onClick={() => onClose(false)}>
            Cancel
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/** What was typed, once they stop typing. */
export function useSettled(value: string): string {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), 250);
    return () => clearTimeout(timer);
  }, [value]);
  return settled;
}
