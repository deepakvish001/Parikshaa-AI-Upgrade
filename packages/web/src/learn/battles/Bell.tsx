import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "../../api.ts";
import { ScreenLink, useLearn } from "../context.tsx";
import { useLearnConfig, useLearnData } from "../data.tsx";
import { bellKey } from "../news.tsx";
import { FriendsApi } from "./api-friends.ts";
import "./bell.css";

/**
 * On every page of Learn while Battles is on and somebody is signed in (LearnApp.tsx): asks what friends want of them, for
 * the counts in the side bar, and shows a friend's challenge over the page. Asking also says that the learner is here.
 * `quiet`: a battle, a timed test or a project is on, where nothing comes over the page.
 */
const EVERY_MS = 15_000;

export function Bell({ quiet }: { readonly quiet: boolean }) {
  const { site } = useLearn();
  const { config } = useLearnConfig();
  const { client, token } = useLearnData();
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: bellKey(site, token),
    queryFn: () => new FriendsApi(client).bell(),
    enabled: token !== null,
    refetchInterval: (q) => (q.state.error instanceof ApiError && q.state.error.status === 403 ? false : EVERY_MS),
    refetchOnWindowFocus: "always",
    retry: false,
  });
  const invite = query.data?.invite ?? null;
  // One I said no to, or closed, does not come back.
  const [gone, setGone] = useState<readonly string[]>([]);
  const decline = useMutation({ mutationFn: (id: string) => new FriendsApi(client).decline(id), onSettled: () => void queryClient.invalidateQueries({ queryKey: bellKey(site, token) }) });
  const shown = quiet || invite === null || gone.includes(invite.id) ? null : invite;
  // A tab behind others says it in its title.
  const from = shown?.from ?? null;
  useEffect(() => {
    if (from === null) return;
    const was = document.title;
    document.title = `${from} wants a battle`;
    return () => {
      document.title = was;
    };
  }, [from]);
  return (
    <div className="lbb" role="status">
      {shown === null ? null : (
        <section className="lbb-card" aria-label="A friend's challenge">
          <p>
            <b>{shown.from} wants a battle</b>
            <span>
              {shown.topic ?? "Any topic"}, {config.levelNames[shown.level]}, {shown.minutes} min
            </span>
          </p>
          <div>
            <button
              type="button"
              className="ln-btn"
              onClick={() => {
                setGone([...gone, shown.id]);
                decline.mutate(shown.id);
              }}
            >
              Not now
            </button>
            <ScreenLink to={`battles/join/${shown.code}`} className="ln-btn ln-btn-pri">
              Play
            </ScreenLink>
          </div>
        </section>
      )}
    </div>
  );
}
