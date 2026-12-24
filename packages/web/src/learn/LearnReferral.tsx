import { useId } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { ReferralRewardState } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { usePublicChange, useReferral, type ReferralView } from "./api-public.ts";
import { hereAsNext, useLearnData } from "./data.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { icon } from "./icons.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Buttons, dayOf, inWords, NothingYet, Panel, PublicFrame, rupees, SectionHead, sectionOf, Waiting } from "./public-parts.tsx";

/**
 * Invite friends (TUF-PARITY-PLAN §2 row 85): what a friend and the inviter get, a worked sum on a plan the site really
 * sells, what the learner's link earned so far, and the link itself. No friend is named, and no bank account is asked
 * for: the team pays by hand and records it. While the site sells no plan (`example` is null: it is worked out on one)
 * there is nothing to save or earn, so nothing is promised and no link is made; what a link earned before still shows.
 */

const Copy = icon(
  "copy",
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
  </>,
);
const Wallet = icon(
  "wallet",
  <>
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
  </>,
);

const STATE: Readonly<Record<ReferralRewardState, string>> = { pending: "Waiting", due: "To be paid", paid: "Paid", void: "Cancelled" };

function Link({ view }: { readonly view: ReferralView }) {
  const { signedIn, site } = useLearnData();
  const { notify } = useLearn();
  const id = useId();
  const make = usePublicChange((api) => api.makeLink(), "referral");
  if (!signedIn) {
    const next = hereAsNext(site);
    return (
      <Panel title="Your invite link">
        <p>Sign in to get a link of your own.</p>
        <ScreenLink to={next === null ? "signin" : `signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-pri">
          Sign in
        </ScreenLink>
      </Panel>
    );
  }
  if (view.link === null) {
    const confirm = make.error instanceof ApiError && make.error.code === "email_not_verified";
    return (
      <Panel title="Your invite link">
        <p>One link, yours for good. It carries a code and nothing else about you.</p>
        <button type="button" className="ln-btn ln-btn-pri" disabled={make.isPending} onClick={() => make.mutate()}>
          {make.isPending ? "Making it…" : "Make my link"}
        </button>
        {make.isError ? (
          <p className="lh-err" role="alert">
            {confirm ? "Confirm your email address first: the link is in your inbox." : "The link was not made. Try again."}
          </p>
        ) : null}
      </Panel>
    );
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(view.link!);
      notify({ tone: "ok", text: "Link copied" });
    } catch {
      notify({ tone: "error", text: "Could not copy: select the link and copy it" });
    }
  };
  return (
    <Panel title="Your invite link">
      {view.stopped ? <p className="lh-err">This link has been stopped. What it earned stays; ask our team about it.</p> : null}
      <label className="ln-sr" htmlFor={id}>
        Your invite link
      </label>
      <div className="lh-copy">
        <input id={id} className="ln-input" readOnly value={view.link} onFocus={(e) => e.target.select()} />
        <button type="button" className="ln-btn ln-btn-pri" disabled={view.stopped} onClick={() => void copy()}>
          <Copy />
          Copy
        </button>
      </div>
      <p className="ln-faint">
        Or give a friend the code <strong>{view.code}</strong> to type at checkout.
      </p>
    </Panel>
  );
}

function Earnings({ view }: { readonly view: ReferralView }) {
  return (
    <section className="lh-sec" aria-label="What your link has earned">
      <h2 className="lh-h2">What your link has earned</h2>
      <dl className="lh-sums">
        <div className="ln-card ln-card-pad">
          <dt>Earned in all</dt>
          <dd>{rupees(view.earnedPaise)}</dd>
        </div>
        <div className="ln-card ln-card-pad">
          <dt>Not paid yet</dt>
          <dd>{rupees(view.pendingPaise)}</dd>
        </div>
      </dl>
      <h3 className="ln-h3">Each reward</h3>
      {view.history.length === 0 ? (
        <Empty icon={<Wallet />} title="No reward so far" body="When a friend buys a first plan through your link, it shows here." headingLevel={3} />
      ) : (
        <div className="lh-scroll" tabIndex={0} role="region" aria-label="What your link earned">
          <table className="lh-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Amount</th>
                <th scope="col">State</th>
              </tr>
            </thead>
            <tbody>
              {view.history.map((h, i) => (
                <tr key={`${h.earnedAt}-${i}`}>
                  <th scope="row">{dayOf(h.earnedAt)}</th>
                  <td>{rupees(h.amountPaise)}</td>
                  <td>
                    {STATE[h.state]}
                    {h.state === "pending" ? `, due ${dayOf(h.dueAt)}` : h.state === "void" && h.note !== "" ? `: ${h.note}` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/** `referral`. */
export function Referral(_: LanePageProps) {
  const referral = useReferral();
  const { signedIn } = useLearnData();
  if (referral.data === undefined) return <Waiting title="Bring a friend" query={referral} />;
  const view = referral.data;
  if (view.example === null)
    return (
      <PublicFrame>
        <h1 className="ln-page-h1">Bring a friend</h1>
        <NothingYet title="Nothing to share yet" body="Invite links open when this site sells a plan. Until then everything open here is free, for you and for your friends." action="Open the lessons" />
        {signedIn && view.history.length > 0 ? <Earnings view={view} /> : null}
      </PublicFrame>
    );
  const rules = view.page.referral;
  const hero = sectionOf(view.page, "hero");
  const example = sectionOf(view.page, "example");
  const steps = sectionOf(view.page, "steps");
  const terms = sectionOf(view.page, "terms");
  return (
    <PublicFrame>
      {hero === null ? (
        <h1 className="ln-page-h1">Bring a friend</h1>
      ) : (
        <>
          <SectionHead section={hero} first />
          <Buttons buttons={hero.buttons} />
        </>
      )}
      <div className="lh-cols">
        <div className="lh-main">
          {rules === null ? null : (
            <section className="ln-card ln-card-pad lh-reward" aria-label="What you both get">
              {rules.rewardPercent === 0 ? null : (
                <p className="lh-reward-t">
                  <strong>{rules.rewardPercent}%</strong> of their first plan for you
                </p>
              )}
              <p>{rules.friendPercent}% off for your friend</p>
            </section>
          )}
          {example === null || view.example === null ? null : (
            <Panel title={inWords(example.title)}>
              <Markdown source={inWords(example.body)} />
              <dl className="lh-sum">
                <div>
                  <dt>{view.example.plan}</dt>
                  <dd>{rupees(view.example.listPaise)}</dd>
                </div>
                <div>
                  <dt>Your friend pays</dt>
                  <dd>{rupees(view.example.friendPaysPaise)}</dd>
                </div>
                <div>
                  <dt>Without GST</dt>
                  <dd>{rupees(view.example.withoutGstPaise)}</dd>
                </div>
                <div className="lh-sum-end">
                  <dt>You earn</dt>
                  <dd>{rupees(view.example.rewardPaise)}</dd>
                </div>
              </dl>
            </Panel>
          )}
          {signedIn ? <Earnings view={view} /> : null}
        </div>
        <div className="lh-side">
          <Link view={view} />
          {steps === null ? null : (
            <Panel title={inWords(steps.title)}>
              <ol className="lh-steps">
                {steps.items.map((item, i) => (
                  <li key={`${item.title.en}-${i}`}>
                    <strong>{inWords(item.title)}</strong>
                    {inWords(item.body) === "" ? null : <Markdown source={inWords(item.body)} />}
                  </li>
                ))}
              </ol>
            </Panel>
          )}
          {terms === null ? null : (
            <Panel title={inWords(terms.title)}>
              <Markdown source={inWords(terms.body)} />
              {rules === null ? null : (
                <p className="ln-faint">
                  Your friend's account must be at most {rules.newAccountDays} days old. Your link counts up to {rules.monthlyCap} friends a month. A reward is due {rules.holdDays} days after the payment.
                </p>
              )}
            </Panel>
          )}
        </div>
      </div>
    </PublicFrame>
  );
}
