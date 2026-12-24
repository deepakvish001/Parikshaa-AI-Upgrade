import { useId, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trophy } from "lucide-react";
import type { HallStatus } from "@parikshaa/core/browser";
import { ConsoleError } from "../api.ts";
import { LearnPublicApi, type HallRow } from "../learn-public-api.ts";
import { EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-public.css";

/**
 * "Hall of fame" (lane H; docs/learn/launch/tp-all/SEAM.md): the published success stories whose learner agreed, on their own page, to show them on
 * the open web, with what they agreed to and when. Staff show or hide them and set the order; there is no way here to
 * add a story its learner has not agreed to, and one taken back leaves this list.
 */

const KEY = ["practice", "hall-of-fame"];
const STATE: Readonly<Record<HallStatus, readonly [string, string]>> = { waiting: ["Waiting for you", "pill tone-warn"], shown: ["Shown", "pill tone-ok"], hidden: ["Hidden", "pill"] };
const failure = (error: unknown, fallback: string) => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);

function Entry({ entry, client, canWrite }: { readonly entry: HallRow; readonly client: LaneTabProps["client"]; readonly canWrite: boolean }) {
  const queries = useQueryClient();
  const [position, setPosition] = useState(String(entry.position));
  const place = /^\d{1,4}$/.test(position) ? Number(position) : null;
  const decide = useMutation({ mutationFn: (status: "shown" | "hidden") => new LearnPublicApi(client).decideHall(entry.storyId, status, place ?? 0), onSettled: () => queries.invalidateQueries({ queryKey: KEY }) });
  return (
    <li className="lh-section">
      <div className="bar">
        <strong>
          {entry.company}, {entry.role}
        </strong>
        <span className={STATE[entry.status][1]}>{STATE[entry.status][0]}</span>
      </div>
      <p className="notice">
        Shown as {entry.shownName}. Agreed on {new Date(entry.consentAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} (words {entry.consentVersion}).
      </p>
      <details>
        <summary>Read the story</summary>
        <p className="lh-story">{entry.story}</p>
      </details>
      {decide.isError ? (
        <p className="error" role="alert">
          {failure(decide.error, "It was not changed.")}
        </p>
      ) : null}
      {canWrite ? (
        <div className="row">
          <label>
            Order (0 comes first)
            <input type="number" min={0} max={9999} value={position} onChange={(e) => setPosition(e.target.value)} />
          </label>
          <button type="button" disabled={decide.isPending || place === null || (entry.status === "shown" && place === entry.position)} onClick={() => decide.mutate("shown")}>
            {entry.status === "shown" ? "Save the order" : "Show it"}
          </button>
          {entry.status === "hidden" ? null : (
            <button type="button" className="secondary" disabled={decide.isPending || place === null} onClick={() => decide.mutate("hidden")}>
              Hide it
            </button>
          )}
        </div>
      ) : null}
    </li>
  );
}

export function HallOfFameAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const read = useQuery({ queryKey: KEY, queryFn: () => new LearnPublicApi(client).hall() });
  return (
    <section className="card lh-admin" aria-labelledby={id}>
      <h2 id={id}>Hall of fame</h2>
      <p className="notice">Only stories you published under Success stories, and whose learner agreed on the Hall of fame page to show them to anyone. Read each once more before it goes up: no phone number, no one else's name.</p>
      {read.isError ? (
        <>
          <p className="error" role="alert">
            {failure(read.error, "The stories could not be read.")}
          </p>
          <button type="button" onClick={() => void read.refetch()}>
            Try again
          </button>
        </>
      ) : read.data === undefined ? (
        <SkeletonRows rows={3} columns={3} label="Loading stories…" />
      ) : read.data.length === 0 ? (
        <EmptyState icon={Trophy} compact>
          No learner has agreed to show a story yet.
        </EmptyState>
      ) : (
        <ul className="lh-sections">
          {read.data.map((entry) => (
            <Entry key={`${entry.storyId}-${entry.status}-${entry.position}`} entry={entry} client={client} canWrite={can.write} />
          ))}
        </ul>
      )}
      {can.write ? null : <p className="notice">Only an author or an owner can show or hide a story.</p>}
    </section>
  );
}
