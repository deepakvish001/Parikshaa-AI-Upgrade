import { useId, useMemo, useState } from "react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, Users } from "lucide-react";
import type { BoardMemberRow } from "@parikshaa/core/browser";
import { LearnSocialApi } from "../learn-social-api.ts";
import { ago, EmptyState, SkeletonRows } from "./kit.tsx";
import type { LaneTabProps } from "./lane-tabs.tsx";
import { failed, LoadFailed, ModeratorOnly, ReasonDialog, SettingsCard, useSettled, when } from "./social-kit.tsx";

/**
 * The leaderboard's page (TP2 row 72; TP2-PLAN §12.5): its smallest group, and who is on it: the name others see beside
 * the account's, this week's points, and the three things a moderator does about a name: hide it, show it again, or
 * ask for another.
 */
export function LeaderboardAdmin({ client, can }: LaneTabProps) {
  const id = useId();
  const api = useMemo(() => new LearnSocialApi(client), [client]);
  return (
    <section className="card lb-admin" aria-labelledby={id}>
      <h2 id={id}>Leaderboard</h2>
      <p className="notice">
        A weekly and monthly board of points for work done. Only learners who join are on it, under a name they type for it. Other learners never see the account&apos;s name.
      </p>
      <ModeratorOnly allowed={can.desk?.moderate ?? "no"}>
        <SettingsCard api={api} part="leaderboard" />
        <Members api={api} />
      </ModeratorOnly>
    </section>
  );
}

const STATE = { shown: "Shown", hidden: "Hidden", under_18: "Not shown: under 18", left: "Left while hidden" } as const;

function Members({ api }: { readonly api: LearnSocialApi }) {
  const queryClient = useQueryClient();
  const [typed, setTyped] = useState("");
  const q = useSettled(typed.trim());
  const [hiding, setHiding] = useState<BoardMemberRow | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const list = useInfiniteQuery({
    queryKey: ["practice", "social", "members", q],
    queryFn: ({ pageParam }) => api.members(q, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.next ?? undefined,
    retry: false,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", "social", "members"] });
  const step = useMutation({
    mutationFn: ({ member, what }: { member: BoardMemberRow; what: "show" | "rename" }) => (what === "show" ? api.showMember(member.learnerId) : api.askRename(member.learnerId)),
    onSuccess: (_, { member, what }) => {
      setSaid(what === "show" ? `${member.name} is on the board again.` : `${member.learner} may change their name now.`);
      return refresh();
    },
  });
  const members = list.data?.pages.flatMap((p) => p.members);
  return (
    <>
      <label className="search">
        <Search aria-hidden="true" />
        <span className="visually-hidden">Find a member by board name or account name</span>
        <input type="search" value={typed} placeholder="Find a member by board name or account name" onChange={(e) => setTyped(e.target.value)} />
      </label>
      <p className="notice" role="status">
        {said ?? ""}
      </p>
      {step.isError ? (
        <p className="error" role="alert">
          {failed(step.error, "That did not work.")}
        </p>
      ) : null}
      {list.isError ? (
        <LoadFailed error={list.error} what="The members" onRetry={() => void list.refetch()} />
      ) : members === undefined ? (
        <SkeletonRows rows={4} columns={5} label="Loading members…" />
      ) : members.length === 0 ? (
        <EmptyState icon={Users} compact>
          {q === "" ? "Nobody has joined the leaderboard yet." : `No member matches “${q}”.`}
        </EmptyState>
      ) : (
        <>
          <table className="lb-members">
            <thead>
              <tr>
                <th scope="col">Board name</th>
                <th scope="col">Account</th>
                <th scope="col" className="num">
                  This week
                </th>
                <th scope="col">State</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.learnerId}>
                  <th scope="row" data-label="Board name">
                    {m.name}
                    {m.renameAsked ? <span className="lb-sub">Asked for another name</span> : null}
                  </th>
                  <td data-label="Account">
                    {m.learner}
                    <span className="lb-sub">
                      Joined{" "}
                      <time dateTime={m.joinedAt} title={when(m.joinedAt)}>
                        {ago(m.joinedAt)}
                      </time>
                    </span>
                  </td>
                  <td data-label="This week" className="num">
                    {m.points}
                  </td>
                  <td data-label="State">
                    <span className={m.state === "shown" ? "pill tone-ok" : "pill"}>{STATE[m.state]}</span>
                    {m.hiddenReason === null ? null : (
                      <span className="lb-sub">
                        {m.hiddenBy}: {m.hiddenReason}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="lb-actions">
                      {m.hiddenReason === null ? (
                        <>
                          <button type="button" className="secondary" disabled={m.renameAsked || step.isPending} onClick={() => step.mutate({ member: m, what: "rename" })}>
                            Ask for a new name<span className="visually-hidden">: {m.name}</span>
                          </button>
                          <button type="button" className="secondary" onClick={() => setHiding(m)}>
                            Hide<span className="visually-hidden">: {m.name}</span>
                          </button>
                        </>
                      ) : (
                        <button type="button" className="secondary" disabled={step.isPending} onClick={() => step.mutate({ member: m, what: "show" })}>
                          Show again<span className="visually-hidden">: {m.name}</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.hasNextPage ? (
            <button type="button" className="secondary" disabled={list.isFetchingNextPage} onClick={() => void list.fetchNextPage()}>
              {list.isFetchingNextPage ? "Loading…" : "Show more"}
            </button>
          ) : null}
        </>
      )}
      {hiding === null ? null : (
        <ReasonDialog
          title="Hide from the leaderboard"
          what={`${hiding.name} (${hiding.learner}) leaves the board at once, and sees your reason there. Leaving and joining again does not undo it.`}
          button="Hide"
          run={(reason) => api.hideMember(hiding.learnerId, reason)}
          onClose={(done) => {
            if (done) {
              setSaid(`${hiding.name} is hidden.`);
              void refresh();
            }
            setHiding(null);
          }}
        />
      )}
    </>
  );
}
