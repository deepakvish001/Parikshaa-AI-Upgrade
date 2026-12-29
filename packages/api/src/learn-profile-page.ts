import { usernameOf, type OrgId } from "@parikshaa/core";
import type { PracticeSite } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import type { LearnPublic } from "./learn-public.js";
import type { LearnSpace } from "./learn-space.js";
import { cardMark, profileCardSvg, type ProfileCardData, type ProfileCardShape } from "./profile-card.js";
import { profileHtml, solvedIn } from "./public-profile.js";

/**
 * A learner's own page at `/u/<username>`, on whatever site they learn (docs/learn/PROOF-BUILD.md P1), and its two
 * pictures. It is there only while all of this holds: the site is open and has Profile, `publicProfile` and `profilePage`
 * on; its owner opened it, said they are 18 or older and told no contest otherwise; no moderator hid it; the account is
 * not deleted. All of it is asked at every request, so a page closed a moment ago is gone; only the numbers are kept, for
 * KEEP_MS. Anything else is one and the same 404: nobody learns that a closed page, or a learner, is there.
 */

const KEEP_MS = 30_000;
const KEPT = 300;
type Numbers = Awaited<ReturnType<LearnSpace["recordOf"]>> & Awaited<ReturnType<LearnSpace["pageParts"]>>;
type Open = NonNullable<Awaited<ReturnType<LearnSpace["store"]["openProfile"]>>>;

/** `to`: the owner goes by another name now, and this is its page. */
export type PageAnswer<T> = { readonly kind: "none" } | { readonly kind: "moved"; readonly to: string } | { readonly kind: "page"; readonly page: T };
interface Found {
  readonly site: PracticeSite;
  readonly username: string;
  readonly profile: Open;
}
const NONE = { kind: "none" } as const;

export class ProfilePages {
  readonly #numbers = new Map<string, { readonly at: number; readonly value: Promise<Numbers> }>();

  constructor(
    private readonly base: LaneBase,
    private readonly space: LearnSpace,
    private readonly pages: Pick<LearnPublic, "frameOf" | "missing" | "origin">,
  ) {}

  /** The open page of a name: `orgId` asks as that site's older address does (0125). */
  async #find(typed: string, orgId?: OrgId): Promise<Found | null> {
    const asked = usernameOf(typed);
    const owner = asked === null ? null : await this.base.community.usernameOwner(asked, orgId);
    if (owner === null) return null;
    const [site, config] = await Promise.all([this.base.practice.siteFor(owner.orgId), this.base.settings(owner.orgId)]);
    const on = config.features.publicProfile && config.features.profilePage && config.screens.some((s) => s.id === "profile" && s.state === "on");
    if (site === null || !site.open || !on) return null;
    const profile = await this.space.store.openProfile(owner.orgId, owner.username);
    return profile === null ? null : { site, username: owner.username, profile };
  }

  /** Where a site's older address of a profile leads: the profile's own page, or null while it has none that is open. */
  async pathFor(site: PracticeSite, username: string): Promise<string | null> {
    const found = await this.#find(username, site.orgId);
    return found === null ? null : `/u/${found.username}`;
  }

  #numbersOf(orgId: OrgId, learnerId: string): Promise<Numbers> {
    const key = `${orgId}/${learnerId}`;
    const now = this.base.now();
    const hit = this.#numbers.get(key);
    if (hit !== undefined && now - hit.at < KEEP_MS) return hit.value;
    const value = Promise.all([this.space.recordOf(orgId, learnerId), this.space.pageParts(orgId, learnerId)]).then(([record, parts]) => ({ ...record, ...parts }));
    this.#numbers.delete(key);
    this.#numbers.set(key, { at: now, value });
    if (this.#numbers.size > KEPT) this.#numbers.delete(this.#numbers.keys().next().value!);
    value.catch(() => this.#numbers.delete(key));
    return value;
  }

  async #shown({ site, username, profile }: Found) {
    const numbers = await this.#numbersOf(site.orgId, profile.learnerId);
    const view = await this.space.view(site.orgId, profile, numbers);
    const shows = (id: "proof" | "contests" | "built") => view.sections.includes(id);
    const proof = shows("proof") ? numbers.proof : null;
    const contests = shows("contests") ? numbers.contests : null;
    const built = shows("built") ? numbers.built : [];
    const solved = view.kinds === null ? 0 : solvedIn(view.kinds.dsa) + solvedIn(view.kinds.sql) + solvedIn(view.kinds.web) + solvedIn(view.kinds.ml);
    const card: ProfileCardData = {
      name: view.name,
      username,
      headline: view.body.headline,
      site: site.title,
      url: `${this.pages.origin}/u/${username}`,
      // The proof first, as on the page.
      numbers: [
        ...(proof === null ? [] : [[proof.score, "Pramaan Score"] as const]),
        ...(proof === null || proof.verified.total === 0 ? [] : [[proof.verified.total, "Verified solves"] as const]),
        ...(solved === 0 ? [] : [[solved, "Problems solved"] as const]),
        ...(built.length === 0 ? [] : [[built.length, built.length === 1 ? "Project built" : "Projects built"] as const]),
        ...(contests === null || contests.rating === null ? [] : [[String(contests.rating), "Contest rating"] as const]),
        ...(view.totals === null || view.totals.activeDays === 0 ? [] : [[view.totals.activeDays, "Active days, one year"] as const]),
      ].map(([value, what]) => ({ value: typeof value === "string" ? value : value.toLocaleString("en-IN"), what })),
    };
    return { view, proof, contests, built, card };
  }

  async html(typed: string, reader: string): Promise<PageAnswer<{ readonly html: string; readonly listed: boolean }>> {
    const found = await this.#find(typed);
    if (found === null) return NONE;
    if (typed !== found.username) return { kind: "moved", to: `/u/${found.username}` };
    const { site, username, profile } = found;
    const [{ view, proof, contests, built, card }, frame, config] = await Promise.all([this.#shown(found), this.pages.frameOf(site, `/u/${username}`), this.base.settings(site.orgId)]);
    await this.space.countView(site.orgId, profile.learnerId, reader);
    // The picture's own mark is in its address, so a chat that kept an older one asks again once the card says something else.
    const at = (shape: ProfileCardShape, file: string) => `/u/${username}/${file}?v=${cardMark(profileCardSvg(shape, card))}`;
    const html = profileHtml(frame, { ...view, username, contests, proof, built, levels: config.levelNames, cards: { wide: at("wide", "card.png"), story: at("story", "story.png") } });
    return { kind: "page", page: { html, listed: view.body.listed } };
  }

  async card(typed: string, shape: ProfileCardShape): Promise<PageAnswer<string>> {
    const found = await this.#find(typed);
    if (found === null) return NONE;
    if (typed !== found.username) return { kind: "moved", to: `/u/${found.username}/${shape === "wide" ? "card" : "story"}.png` };
    return { kind: "page", page: profileCardSvg(shape, (await this.#shown(found)).card) };
  }

  missing(): Promise<string> {
    return this.pages.missing("/u");
  }
}
