import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Donut, Empty, Seg } from "@parikshaa/brand/kit";
import type { CompanyWindow } from "@parikshaa/core/browser";
import { refusal, useSpaceCompanies, useSpaceCompany, type CompaniesPage, type CompanyItem, type CompanyView } from "./api-space.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Offline, SignedOut, useLearnData, useOnline, useSettings } from "./data.tsx";
import { ArrowRight, Lock, MessagesSquare, Search, Target } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { screenOn } from "./screen-on.ts";
import { count, dateOf, Head, Logo, Nothing, Pager, pending, ProblemTable } from "./space-parts.tsx";
import { StoryLink } from "./story-link.tsx";

/**
 * Companies (lane D; TUF-PARITY-PLAN §2 item 54): every company with how many problems it was reported asking in the
 * window chosen (staff offer 30, 60, 90 days and all), and a company's page (`companies/<company>`): its problems
 * most asked first, their levels and topics, and what people wrote about its interviews. Counts are of reports.
 */
export function Companies({ sub }: LanePageProps) {
  return sub === null ? <All /> : <One key={sub} slug={sub.split("/")[0]!} />;
}

const WINDOW: Readonly<Record<CompanyWindow, string>> = { "30": "30 days", "60": "60 days", "90": "90 days", all: "All time" };
const SHOWN = 24;

function All() {
  const query = useSpaceCompanies();
  const wait = pending(query, { title: "Companies", shape: "cards" });
  return wait !== null || query.data === undefined ? wait : <Directory page={query.data} />;
}

type Region = "all" | "global" | "india";

function Directory({ page }: { readonly page: CompaniesPage }) {
  const online = useOnline();
  const [window, setWindow] = useState<CompanyWindow>(page.first);
  const [region, setRegion] = useState<Region>("all");
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  const asked = (c: CompanyItem) => c.problems[window] ?? 0;
  const q = text.trim().toLowerCase();
  const both = page.companies.some((c) => c.region === "india") && page.companies.some((c) => c.region === "global");
  const found = page.companies.filter((c) => (region === "all" || c.region === region) && c.name.toLowerCase().includes(q)).sort((a, b) => asked(b) - asked(a) || a.name.localeCompare(b.name));
  const aims = page.companies.filter((c) => c.target);
  const pages = Math.max(1, Math.ceil(found.length / SHOWN));
  const here = Math.min(at, pages - 1);
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head title={page.title} sub={page.intro} />
      {page.companies.length === 0 ? (
        <Nothing of="folder" title="No companies yet" body="They show here once the site's team adds what they were reported asking." />
      ) : (
        <>
          {aims.length === 0 ? null : (
            <section className="ln-card ln-card-pad" aria-labelledby="lds-aims">
              <div className="lds-sec-h">
                <h2 className="ln-h3" id="lds-aims">
                  You are aiming for
                </h2>
              </div>
              <ul className="lds-chips">
                {aims.map((c) => (
                  <li key={c.slug}>
                    <ScreenLink to={`companies/${c.slug}`} className="ln-btn ln-btn-sm">
                      <Target aria-hidden="true" />
                      {c.name}
                    </ScreenLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="lds-tools">
            <label className="lds-search">
              <Search aria-hidden="true" />
              <span className="ln-sr">Search companies</span>
              <input
                className="ln-input"
                type="search"
                value={text}
                placeholder="Search companies"
                onChange={(event) => {
                  setText(event.target.value);
                  setAt(0);
                }}
              />
            </label>
            {page.windows.length < 2 ? null : <Seg<CompanyWindow> label="Asked within" items={page.windows.map((w) => ({ id: w, label: WINDOW[w] }))} value={window} onChange={setWindow} />}
            {both ? (
              <Seg<Region>
                label="Where they hire"
                items={[
                  { id: "all", label: "All" },
                  { id: "global", label: "Global" },
                  { id: "india", label: "India" },
                ]}
                value={region}
                onChange={(r) => {
                  setRegion(r);
                  setAt(0);
                }}
              />
            ) : null}
          </div>
          <p className="ln-faint lds-hint" role="status">
            {count(found.length, "company", "companies")}
          </p>
          {found.length === 0 ? (
            <Empty title="No company by that name" body="Check the spelling, or clear the search." />
          ) : (
            <ul className="lds-cards" aria-label="Companies">
              {found.slice(here * SHOWN, (here + 1) * SHOWN).map((c) => (
                <li key={c.slug}>
                  <ScreenLink to={`companies/${c.slug}`} className="lds-card">
                    <span className="lds-card-top">
                      <Logo name={c.name} logo={c.logo} />
                      <b className="lds-card-name">{c.name}</b>
                    </span>
                    <span className="lds-card-foot ln-faint">
                      <span>{count(asked(c), "problem", "problems")}</span> {c.experiences === 0 ? null : <span>{count(c.experiences, "write-up", "write-ups")}</span>}
                    </span>
                  </ScreenLink>
                </li>
              ))}
            </ul>
          )}
          <Pager page={here} pages={pages} onPage={setAt} />
        </>
      )}
    </div>
  );
}

function One({ slug }: { readonly slug: string }) {
  const [window, setWindow] = useState<CompanyWindow | null>(null);
  const query = useSpaceCompany(slug, window);
  const wait = pending(query, {
    title: "Companies",
    missing: (
      <Nothing of="folder" title="No such company" body="It may have been renamed.">
        <ScreenLink to="companies" className="ln-btn ln-btn-pri">
          All companies
        </ScreenLink>
      </Nothing>
    ),
  });
  return wait !== null || query.data === undefined ? wait : <Company c={query.data} window={window ?? query.data.window} setWindow={setWindow} />;
}

function Company({ c, window, setWindow }: { readonly c: CompanyView; readonly window: CompanyWindow; readonly setWindow: (w: CompanyWindow) => void }) {
  const { site, go, notify } = useLearn();
  const { client, signedIn } = useLearnData();
  const online = useOnline();
  const config = useSettings();
  const queryClient = useQueryClient();
  const [ask, setAsk] = useState(false);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
  const wrong = (error: unknown) => notify({ tone: "error", text: refusal(error, "That did not go through. Try again.") });
  const aim = useMutation({ mutationFn: () => client.setTarget(c.slug, !c.target), onError: wrong, onSettled: refresh });
  const start = useMutation({
    mutationFn: () => client.startCompanyList(c.slug),
    onSuccess: ({ list, added }) => {
      notify({ tone: "ok", text: `${count(added, "problem is", "problems are")} in your list ${list}.` });
      if (screenOn(config, "lists")) go("lists");
    },
    onError: wrong,
    onSettled: refresh,
  });
  const total = c.counts[window] ?? 0;
  const topicMost = Math.max(1, ...c.topics.map((t) => t.problems));
  return (
    <div className="ln-stack lds-page">
      {online ? null : <Offline />}
      <Head title={c.name} sub={c.about} back={{ to: "companies", label: "All companies" }}>
        <button type="button" className="ln-btn" aria-pressed={c.target} disabled={!online || aim.isPending} onClick={() => (signedIn ? aim.mutate() : setAsk(true))}>
          <Target aria-hidden="true" />
          {c.target ? "Aiming for it" : "Aim for it"}
        </button>
        <button type="button" className="ln-btn ln-btn-pri" disabled={!online || start.isPending || (c.counts["all"] ?? total) === 0} onClick={() => (signedIn ? start.mutate() : setAsk(true))}>
          Save as a list
        </button>
      </Head>
      {ask && !signedIn ? <SignedOut title="Sign in to aim for a company" /> : null}
      <div className="lds-two">
        <div className="lds-col">
          <section className="ln-card" aria-label="Problems asked">
            <div className="lds-tablehead">
              {c.windows.length < 2 ? (
                <b>{WINDOW[window]}</b>
              ) : (
                <Seg<CompanyWindow>
                  label="Asked within"
                  items={c.windows.map((w) => ({
                    id: w,
                    label: (
                      <>
                        {WINDOW[w]} <span className="ln-faint">{c.counts[w] ?? 0}</span>
                      </>
                    ),
                  }))}
                  value={window}
                  onChange={setWindow}
                />
              )}
              <span role="status">{signedIn ? `${c.solved} / ${total} solved` : count(total, "problem", "problems")}</span>
            </div>
            {total === 0 ? (
              <Nothing of="cards" title="Nothing reported in this window" body="Try a longer one." headingLevel={3} />
            ) : (
              <ProblemTable
                label={`What ${c.name} was reported asking`}
                rows={c.problems}
                extra={{
                  head: "Asked",
                  cell: (_, i) => (
                    <span title={`Last reported ${dateOf(c.problems[i]!.lastAsked)}`}>
                      {c.problems[i]!.times}×<span className="ln-sr"> last reported {dateOf(c.problems[i]!.lastAsked)}</span>
                    </span>
                  ),
                }}
              />
            )}
            {c.locked === 0 ? null : (
              <p className="lds-tablehead">
                <span>
                  <Lock aria-hidden="true" className="lds-inline" /> {count(c.locked, "more problem", "more problems")} with company access.
                </span>
              </p>
            )}
          </section>
          {screenOn(config, "experiences") ? <Stories c={c} /> : null}
        </div>
        <aside className="lds-col" aria-label="At a glance">
          {total === 0 ? null : (
            <section className="ln-card ln-card-pad" aria-labelledby="lds-levels">
              <div className="lds-sec-h">
                <h2 className="ln-h3" id="lds-levels">
                  By level
                </h2>
              </div>
              <Donut
                label="Problems by level"
                parts={[
                  { label: config.levelNames.easy, value: c.levels.easy, tone: "tick" },
                  { label: config.levelNames.medium, value: c.levels.medium, tone: "coin" },
                  { label: config.levelNames.hard, value: c.levels.hard, tone: "red" },
                ]}
              >
                <b>{total}</b>
              </Donut>
            </section>
          )}
          {c.topics.length === 0 ? null : (
            <section className="ln-card ln-card-pad" aria-labelledby="lds-topics">
              <div className="lds-sec-h">
                <h2 className="ln-h3" id="lds-topics">
                  By topic
                </h2>
              </div>
              <ul className="lds-entries">
                {c.topics.map((t) => (
                  <li key={t.tag} className="lds-topic">
                    <span>{t.tag}</span> <span className="ln-faint">{t.problems}</span>
                    <span className="lds-bar" aria-hidden="true">
                      <i style={{ width: `${Math.round((t.problems / topicMost) * 100)}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

function Stories({ c }: { readonly c: CompanyView }) {
  return (
    <section aria-labelledby="lds-stories">
      <div className="lds-sec-h">
        <h2 className="ln-h3" id="lds-stories">
          Interviews at {c.name}
        </h2>
        {c.experiences.total === 0 ? null : (
          <ScreenLink to="experiences" className="ln-btn ln-btn-ghost ln-btn-sm">
            See all
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        )}
      </div>
      {c.experiences.total === 0 ? (
        <div className="ln-card ln-card-pad">
          <Empty
            icon={<MessagesSquare />}
            title="Nobody has written about it here yet"
            body="Sat one of its interviews? Say what was asked."
            headingLevel={3}
            action={
              <ScreenLink to="experiences/new" className="ln-btn">
                Write about yours
              </ScreenLink>
            }
          />
        </div>
      ) : (
        <ul className="lds-stories">
          {c.experiences.items.map((e) => (
            <li key={e.id}>
              <StoryLink e={e} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
