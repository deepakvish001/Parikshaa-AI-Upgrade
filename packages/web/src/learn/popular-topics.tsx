import { useId } from "react";
import { Skel } from "@parikshaa/brand/kit";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { PopularTopic } from "../practice/client.ts";
import { ScreenLink } from "./context.tsx";
import { screenOn } from "./dash.ts";
import { useOnline, useTopics } from "./data.tsx";
import { ArrowRight } from "./icons.tsx";
import { DB, fill } from "./text.ts";
import "./learn-dash.css";

/**
 * Popular topics on Aaj (TP1 L5a; TUF-PARITY-PLAN §2 item 25): `GET /topics`, in staff's order (learn-config
 * `popularTopics`) or the most practised, each a card with its published problems and, above the floor, how many
 * solved one in 30 days, opening the practice list on that topic (`practice?topic=<tag>`). Shown while the
 * practice screen is on; nothing while there are no topics; a skeleton while they load, a retry if they fail.
 */

const number = (n: number) => new Intl.NumberFormat("en-IN").format(n);

export function topicMeta(topic: Pick<PopularTopic, "problems" | "solvedLast30d">): string {
  const problems = topic.problems === 1 ? DB.topicProblem : fill(DB.topicProblems, { n: number(topic.problems) });
  return topic.solvedLast30d === null ? problems : `${problems} · ${fill(DB.topicSolved, { n: number(topic.solvedLast30d) })}`;
}

export function PopularTopics({ config }: { readonly config: LearnConfig }) {
  if (!screenOn(config, "practice")) return null;
  return <Topics />;
}

function Topics() {
  const topics = useTopics();
  const online = useOnline();
  const id = useId();
  if (topics.isPending && !online) return null;
  if (topics.isSuccess && topics.data.length === 0) return null;
  return (
    <section className="ln-card ln-card-pad" aria-labelledby={`${id}-h`} aria-busy={topics.isPending}>
      <div className="ld-sec-h">
        <h2 className="ln-h3 ln-grow" id={`${id}-h`}>
          {DB.topics}
        </h2>
        <ScreenLink to="practice" className="ln-btn ln-btn-ghost ln-btn-sm">
          {DB.topicsAll}
        </ScreenLink>
      </div>
      {topics.isPending ? (
        <div className="ld-topics-skel" aria-hidden="true">
          <Skel height={64} />
          <Skel height={64} />
          <Skel height={64} />
        </div>
      ) : topics.isError ? (
        <p className="ld-failed">
          <span className="ln-grow">{DB.sectionFailed}</span>
          <button type="button" className="ln-btn ln-btn-sm" onClick={() => void topics.refetch()} disabled={topics.isFetching}>
            {DB.retry}
          </button>
        </p>
      ) : (
        <ul className="ld-topics">
          {topics.data.map((topic) => (
            <li key={topic.tag}>
              <ScreenLink to={topic.path} className="ld-topic">
                <span className="ld-topic-name">{topic.label}</span>
                <span className="ln-faint">{topicMeta(topic)}</span>
                <ArrowRight aria-hidden="true" className="ld-topic-go" />
              </ScreenLink>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
