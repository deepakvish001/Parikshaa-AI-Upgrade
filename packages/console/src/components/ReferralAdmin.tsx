import { useId, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Gift } from "lucide-react";
import type { ReferralRewardState } from "@parikshaa/core/browser";
import { ConsoleError } from "../api.ts";
import { LearnPublicApi, type RewardRow } from "../learn-public-api.ts";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-public.css";

/**
 * "Referral" (lane H; docs/learn/launch/tp-all/SEAM.md): what invite links earned and whom to pay, and the links themselves. Nothing is paid
 * from here: the team pays outside, then records it with how. The words, the percentages and the limits are the
 * Referral page's, in Content, Landing and blog.
 */

const KEY = ["practice", "referral"];
const STATE: Readonly<Record<ReferralRewardState, readonly [string, string]>> = { pending: ["Waiting days", "pill"], due: ["Pay now", "pill tone-warn"], paid: ["Paid", "pill tone-ok"], void: ["Cancelled", "pill"] };
const rupees = (paise: number) => `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(paise / 100)}`;
const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { dateStyle: "medium" });
const failure = (error: unknown, fallback: string) => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);

export function ReferralAdmin({ client }: LaneTabProps) {
  const id = useId();
  const queries = useQueryClient();
  const [deciding, setDeciding] = useState<{ readonly reward: RewardRow; readonly state: "paid" | "void" } | null>(null);
  const [note, setNote] = useState("");
  const read = useQuery({ queryKey: KEY, queryFn: () => new LearnPublicApi(client).referral() });
  const decide = useMutation({
    mutationFn: (d: NonNullable<typeof deciding>) => new LearnPublicApi(client).decideReward(d.reward.orderId, d.state, note.trim()),
    onSuccess: async () => {
      setDeciding(null);
      await queries.invalidateQueries({ queryKey: KEY });
    },
  });
  const stop = useMutation({ mutationFn: (c: { readonly learnerId: string; readonly stopped: boolean }) => new LearnPublicApi(client).stopCode(c.learnerId, c.stopped), onSuccess: () => queries.invalidateQueries({ queryKey: KEY }) });
  if (read.data === undefined)
    return (
      <section className="card lh-admin" aria-labelledby={id}>
        <h2 id={id}>Referral</h2>
        {read.isError ? (
          <>
            <p className="error" role="alert">
              {failure(read.error, "The rewards could not be read.")}
            </p>
            <button type="button" onClick={() => void read.refetch()}>
              Try again
            </button>
          </>
        ) : (
          <SkeletonRows rows={4} columns={4} label="Loading rewards…" />
        )}
      </section>
    );
  const { codes, rewards } = read.data;
  const due = rewards.filter((r) => r.state === "due");
  const open = (reward: RewardRow, state: "paid" | "void") => {
    setNote("");
    decide.reset();
    setDeciding({ reward, state });
  };
  return (
    <div className="lh-admin">
      <section className="card" aria-labelledby={id}>
        <div className="bar">
          <h2 id={id}>Rewards</h2>
          <span className="pill">
            {due.length} to pay, {rupees(due.reduce((sum, r) => sum + r.amountPaise, 0))}
          </span>
        </div>
        <p className="notice">Pay outside the console, then record it here. The percentages, limits and words are in Content, Landing and blog, Referral. The screen has its own switch in Learn settings.</p>
        {deciding === null ? null : (
          <form
            className="field"
            aria-label={deciding.state === "paid" ? "Record a payment" : "Cancel a reward"}
            onSubmit={(e) => {
              e.preventDefault();
              decide.mutate(deciding);
            }}
          >
            <p>
              {deciding.state === "paid" ? "You paid" : "Cancel"} {rupees(deciding.reward.amountPaise)} {deciding.state === "paid" ? "to" : "for"} {deciding.reward.learner ?? "a deleted account"}.
            </p>
            <label>
              {deciding.state === "paid" ? "How it was paid" : "Why"}
              <input type="text" value={note} minLength={3} maxLength={200} required autoFocus onChange={(e) => setNote(e.target.value)} />
              <small>{deciding.state === "paid" ? "A payment's reference. Never an account number." : "The learner sees this."}</small>
            </label>
            {decide.isError ? (
              <p className="error" role="alert">
                {failure(decide.error, "It was not recorded.")}
              </p>
            ) : null}
            <div className="row">
              <button type="submit" disabled={note.trim().length < 3 || decide.isPending}>
                {deciding.state === "paid" ? "Record it as paid" : "Cancel the reward"}
              </button>
              <button type="button" className="secondary" onClick={() => setDeciding(null)}>
                Back
              </button>
            </div>
          </form>
        )}
        {rewards.length === 0 ? (
          <EmptyState icon={Gift} compact>
            No invite link has earned anything yet.
          </EmptyState>
        ) : (
          <div className="lh-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Learner</th>
                  <th scope="col">Amount</th>
                  <th scope="col">State</th>
                  <th scope="col">Friend paid on</th>
                  <th scope="col">Note</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rewards.map((r) => (
                  <tr key={r.orderId}>
                    <th scope="row">{r.learner ?? "Deleted account"}</th>
                    <td className="num">{rupees(r.amountPaise)}</td>
                    <td>
                      <span className={STATE[r.state][1]}>{STATE[r.state][0]}</span>
                      {r.state === "pending" ? <small className="lh-sub">due {day(r.dueAt)}</small> : null}
                    </td>
                    <td>{day(r.earnedAt)}</td>
                    <td>
                      {r.note}
                      {r.decidedBy === null ? null : <small className="lh-sub">{r.decidedBy}</small>}
                    </td>
                    <td>
                      <span className="row">
                        {r.state === "due" ? (
                          <button type="button" aria-label={`Record as paid: ${r.learner ?? "deleted account"}, ${rupees(r.amountPaise)}`} onClick={() => open(r, "paid")}>
                            Paid
                          </button>
                        ) : null}
                        {r.state === "due" || r.state === "pending" ? (
                          <button type="button" className="quiet" aria-label={`Cancel the reward: ${r.learner ?? "deleted account"}, ${rupees(r.amountPaise)}`} onClick={() => open(r, "void")}>
                            Cancel
                          </button>
                        ) : null}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="card" aria-label="Invite codes">
        <h2>Invite codes</h2>
        {stop.isError ? (
          <p className="error" role="alert">
            {failure(stop.error, "The code was not changed.")}
          </p>
        ) : null}
        {codes.length === 0 ? (
          <p className="notice">No learner has made a link yet.</p>
        ) : (
          <div className="lh-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Learner</th>
                  <th scope="col">Code</th>
                  <th scope="col">Friends who paid</th>
                  <th scope="col">Made</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {codes.map((c) => (
                  <tr key={c.learnerId}>
                    <th scope="row">{c.learner}</th>
                    <td>
                      <code>{c.code}</code>
                      {c.stoppedAt === null ? null : <span className="pill">Stopped</span>}
                    </td>
                    <td className="num">{c.friends}</td>
                    <td>{day(c.createdAt)}</td>
                    <td>
                      <button type="button" className="secondary" disabled={stop.isPending} aria-label={`${c.stoppedAt === null ? "Stop" : "Let work again"}: ${c.code}`} onClick={() => stop.mutate({ learnerId: c.learnerId, stopped: c.stoppedAt === null })}>
                        {c.stoppedAt === null ? "Stop" : "Let work again"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
