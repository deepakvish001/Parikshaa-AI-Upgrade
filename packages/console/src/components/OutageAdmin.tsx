import { useId, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { OutageLevel } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { LearnSupportApi, type Outage, type OutageDraft } from "../learn-support-api.ts";
import { SkeletonRows } from "./kit.tsx";
import { failure, isStale, when } from "./support-kit.tsx";

/**
 * The status notice (lane E, TUF-PARITY-PLAN #67): said once here, it is above every page of Learn within a minute, and
 * marked fixed it stays an hour as "Fixed". Shown to learners only while Learn settings' "Status notice" is on.
 */
const KEY = ["practice", "learn-outages"];
const LEVEL_WORDS: Readonly<Record<OutageLevel, string>> = { down: "Not working", slow: "Slow", notice: "Good to know" };
const NEW: OutageDraft = { level: "down", title: "", body: "", fixed: false, version: 0 };
const draftOf = (o: Outage): OutageDraft => ({ level: o.level, title: o.title, body: o.body, fixed: o.fixedAt !== null, version: o.version });

export function OutageAdmin({ client }: { readonly client: ConsoleClient }) {
  const api = new LearnSupportApi(client);
  const queryClient = useQueryClient();
  const id = useId();
  const list = useQuery({ queryKey: KEY, queryFn: () => api.outages() });
  const [editing, setEditing] = useState<{ readonly id: string | null; readonly draft: OutageDraft } | null>(null);
  const again = () => queryClient.invalidateQueries({ queryKey: KEY });
  const save = useMutation({
    mutationFn: ({ id: which, draft }: { readonly id: string | null; readonly draft: OutageDraft }) => api.saveOutage(which, draft),
    onSuccess: () => setEditing(null),
    onSettled: async (_, error, { id: which }) => {
      await again();
      const fresh = isStale(error) ? queryClient.getQueryData<readonly Outage[]>(KEY)?.find((o) => o.id === which) : undefined;
      if (fresh !== undefined && editing !== null) setEditing({ id: fresh.id, draft: draftOf(fresh) });
    },
  });
  const remove = useMutation({ mutationFn: (which: string) => api.deleteOutage(which), onSettled: again });
  const failed = save.error ?? remove.error;
  const live = (list.data ?? []).filter((o) => o.fixedAt === null);
  const past = (list.data ?? []).filter((o) => o.fixedAt !== null);
  return (
    <section className="card" aria-labelledby={id}>
      <div className="bar">
        <h2 id={id}>Status notice</h2>
        <span className={live.length === 0 ? "pill tone-ok" : "pill tone-warn"}>{list.data === undefined ? "…" : live.length === 0 ? "All well" : `${live.length} on now`}</span>
        <span className="grow" />
        {editing === null ? (
          <button type="button" className="secondary" onClick={() => setEditing({ id: null, draft: NEW })}>
            Say something is wrong
          </button>
        ) : null}
      </div>
      <p className="notice">Shown above every page of Learn while “Status notice” is on in Learn settings. Learners see a change within a minute.</p>
      {list.isError ? (
        <>
          <p className="error" role="alert">
            {failure(list.error, "The notices could not be read.")}
          </p>
          <button type="button" onClick={() => void list.refetch()}>
            Try again
          </button>
        </>
      ) : list.data === undefined ? (
        <SkeletonRows rows={1} columns={3} label="Loading notices…" />
      ) : (
        <>
          {live.length === 0 ? null : (
            <ul className="le-notices">
              {live.map((o) => (
                <li key={o.id}>
                  <span className="pill tone-warn">{LEVEL_WORDS[o.level]}</span>
                  <span className="grow">
                    <b>{o.title}</b> {o.body}
                    <small>
                      Since {when(o.startedAt)}, by {o.updatedBy}
                    </small>
                  </span>
                  <button type="button" className="secondary" disabled={save.isPending} aria-label={`Change "${o.title}"`} onClick={() => setEditing({ id: o.id, draft: draftOf(o) })}>
                    Change
                  </button>
                  <button type="button" disabled={save.isPending} aria-label={`Mark fixed: "${o.title}"`} onClick={() => save.mutate({ id: o.id, draft: { ...draftOf(o), fixed: true } })}>
                    Mark fixed
                  </button>
                </li>
              ))}
            </ul>
          )}
          {past.length === 0 ? null : (
            <details>
              <summary>Past notices ({past.length})</summary>
              <ul className="le-notices">
                {past.map((o) => (
                  <li key={o.id}>
                    <span className="pill tone-ok">Fixed</span>
                    <span className="grow">
                      <b>{o.title}</b>
                      <small>
                        {when(o.startedAt)} to {when(o.fixedAt!)}
                      </small>
                    </span>
                    <button
                      type="button"
                      className="quiet"
                      disabled={remove.isPending}
                      aria-label={`Delete "${o.title}"`}
                      onClick={() => {
                        if (window.confirm(`Delete "${o.title}" from the past notices?`)) remove.mutate(o.id);
                      }}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </>
      )}
      {failed === null ? null : (
        <p className="error" role="alert">
          {failure(failed, "The notice was not saved.")}
        </p>
      )}
      {editing === null ? null : (
        <form
          aria-label={editing.id === null ? "New status notice" : "Change status notice"}
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            save.mutate(editing);
          }}
        >
          <fieldset disabled={save.isPending}>
            <div className="row">
              <label>
                How bad
                <select value={editing.draft.level} onChange={(event) => setEditing({ ...editing, draft: { ...editing.draft, level: event.target.value as OutageLevel } })}>
                  {(Object.keys(LEVEL_WORDS) as OutageLevel[]).map((l) => (
                    <option key={l} value={l}>
                      {LEVEL_WORDS[l]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="le-grow">
                What is wrong, in a few words
                <input type="text" required maxLength={120} value={editing.draft.title} onChange={(event) => setEditing({ ...editing, draft: { ...editing.draft, title: event.target.value } })} />
              </label>
            </div>
            <label>
              What it means for learners, and what to do meanwhile
              <textarea rows={2} maxLength={600} value={editing.draft.body} onChange={(event) => setEditing({ ...editing, draft: { ...editing.draft, body: event.target.value } })} />
            </label>
            <div className="row">
              <button type="submit" disabled={editing.draft.title.trim() === ""}>
                Show it
              </button>
              <button type="button" className="secondary" onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </section>
  );
}
