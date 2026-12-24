import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CircleCheck, Clock, Trophy, Users } from "lucide-react";
import { Empty, OfflineBanner, Seg } from "@parikshaa/brand/kit";
import { useSwitches } from "./after-api.ts";
import type { ContestCard } from "./client.ts";
import { ContestProvider, contestKey, useContest, useHasContest, useOnline } from "./context.tsx";
import { Badge, count, Failed, Frame, LevelBadge, Loading, plural } from "./parts.tsx";
import { chipOf, lengthOf, rangeOf } from "./time.ts";
import "./contest.css";

/**
 * L1, the list of a site's proctored contests (docs/learn/CONTEST.md §3.1; mock `ContestsBody`): upcoming, live and
 * past, each a card with its date, time in IST, length and problems, how many registered, its proctoring level, and
 * the way in. `embedded` draws it without the contest app's frame, inside Learn's shell (§8.4); it then brings its own
 * contest scope.
 */

type Tab = "upcoming" | "live" | "past";

const tabOf = (card: ContestCard): Tab => (card.state === "scheduled" ? "upcoming" : card.state === "live" ? "live" : "past");

export function ContestList({ site, embedded = false }: { readonly site?: string; readonly embedded?: boolean }) {
  const has = useHasContest();
  if (!has) {
    if (site === undefined) throw new Error("ContestList needs a site outside the contest app");
    return (
      <ContestProvider site={site} embedded>
        <ContestList embedded={embedded} />
      </ContestProvider>
    );
  }
  return embedded ? <ListBody /> : (
    <Frame>
      <ListBody />
    </Frame>
  );
}

function ListBody() {
  const { site, client, token } = useContest();
  const online = useOnline();
  const query = useQuery({ queryKey: contestKey(site, "list", token), queryFn: () => client.contests(), staleTime: 30_000 });
  const cards = query.data ?? [];
  const live = cards.filter((c) => tabOf(c) === "live").length;
  const [tab, setTab] = useState<Tab | null>(null);
  const shown: Tab = tab ?? (live > 0 ? "live" : "upcoming");
  const inTab = cards.filter((c) => tabOf(c) === shown);

  return (
    <div className="ct-page">
      <header className="ct-head">
        <span className="ct-eyebrow">Contests</span>
        <h1 className="ct-title">Proctored contests</h1>
        <p className="ct-lede">Timed, with a real rank. Every attempt is recorded, and a person reviews anything that looks wrong before it counts.</p>
      </header>
      {online ? null : <OfflineBanner title="You are offline.">The list shows what was last loaded; registering waits for the network.</OfflineBanner>}
      <Seg
        label="Which contests"
        value={shown}
        onChange={setTab}
        items={[
          { id: "upcoming", label: `Upcoming, ${cards.filter((c) => tabOf(c) === "upcoming").length}` },
          { id: "live", label: `Live, ${live}` },
          { id: "past", label: "Past" },
        ]}
      />
      {query.isPending ? (
        <Loading label="Loading contests…" />
      ) : query.isError ? (
        <Failed error={query.error} onRetry={() => void query.refetch()} what="the contests" />
      ) : inTab.length === 0 ? (
        <Empty
          icon={<Trophy />}
          title={shown === "live" ? "No contest is live right now" : shown === "past" ? "No past contests yet" : "No contest is coming up yet"}
          body="When one is scheduled it shows here, with its date, its rules and what is observed during it."
          action={<PracticeLink />}
        />
      ) : (
        <ul className="ct-cards" aria-label={`${shown === "upcoming" ? "Upcoming" : shown === "live" ? "Live" : "Past"} contests`}>
          {inTab.map((card) => (
            <li key={card.slug}>
              <Card card={card} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PracticeLink() {
  const { href } = useContest();
  return (
    <a className="ct-btn ct-btn-pri" href={href("")}>
      Practise meanwhile
    </a>
  );
}

function Card({ card }: { readonly card: ContestCard }) {
  const { contestVirtual } = useSwitches();
  const { href, follow } = useContest();
  const chip = chipOf(card.startsAt);
  const registered = card.mine?.state === "registered";
  const brief = `contest/${card.slug}`;
  return (
    <article className="ct-row" aria-labelledby={`ct-card-${card.slug}`}>
      <span className="ct-chip" aria-hidden="true">
        <b>{chip.day}</b>
        <span>{chip.month}</span>
      </span>
      <div className="ct-row-main">
        <h2 className="ct-row-title" id={`ct-card-${card.slug}`}>
          <a href={href(brief)} onClick={follow(brief)}>
            {card.title}
          </a>
        </h2>
        <p className="ct-row-meta">
          <span>
            <Clock aria-hidden="true" />
            {rangeOf(card.startsAt, card.endsAt)}
          </span>
          <span>
            {lengthOf(Date.parse(card.startsAt), Date.parse(card.endsAt))} · {plural(card.problems, "problem")}
          </span>
          <span>
            <Users aria-hidden="true" />
            {count(card.registered)} registered
          </span>
        </p>
        <p className="ct-row-badges">
          <LevelBadge preset={card.preset} />
          <Badge tone={card.rated ? "ai" : "plain"}>{card.rated ? "Rated" : "Unrated"}</Badge>
          {card.eligibilityKind === "open" ? null : <Badge>Invited learners only</Badge>}
        </p>
      </div>
      <div className="ct-row-actions">
        {card.mine?.state === "disqualified" ? (
          <Badge tone="red">Disqualified</Badge>
        ) : registered ? (
          <Badge tone="tick" icon={<CircleCheck aria-hidden="true" />}>
            Registered
          </Badge>
        ) : null}
        {card.state === "live" && registered ? (
          <a className="ct-btn ct-btn-pri ct-btn-sm" href={href(`${brief}/live`)} onClick={follow(`${brief}/live`)}>
            Enter
            <ArrowRight aria-hidden="true" />
          </a>
        ) : card.state === "scheduled" && !registered && card.mine?.state !== "disqualified" ? (
          <a className="ct-btn ct-btn-sm" href={href(brief)} onClick={follow(brief)}>
            Register
          </a>
        ) : null}
        {card.state === "ended" || card.state === "reviewing" || card.state === "published" ? (
          <>
            {contestVirtual && card.state === "published" ? (
              <a className="ct-btn ct-btn-sm" href={href(`${brief}/practice`)} onClick={follow(`${brief}/practice`)}>
                Practise
              </a>
            ) : null}
            <a className="ct-btn ct-btn-sm" href={href(`${brief}/result`)} onClick={follow(`${brief}/result`)}>
              Result
            </a>
          </>
        ) : (
          <a className="ct-btn ct-btn-ghost ct-btn-sm" href={href(brief)} onClick={follow(brief)}>
            Rules
            <ArrowRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
