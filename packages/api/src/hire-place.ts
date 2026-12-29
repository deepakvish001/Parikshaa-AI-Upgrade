import type { OrgId } from "@parikshaa/core";
import type { CompanyPlace, HirePlaceStore, IdentityStore } from "@parikshaa/store";
import { HireRefused } from "./hire.js";
import { Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * What a company says of where it is, and the short address of its careers page (docs/hire/lanes/L3.md). Both are its own
 * words, so candidates see them only once Parikshaa has verified it (S18), and only then may it take an address: a name
 * nobody has checked could be someone else's.
 */

/** `/careers/<address>`: lower-case letters and digits, with single dashes between. */
const ADDRESS = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
/** Words a page of ours has or may have, and those that would pass for Parikshaa. Nothing that begins like a company's ID. */
const RESERVED =   "about account admin api app apply apps blog careers company companies console contact contest contests course courses dashboard help hire hiring home institution job jobs learn legal login logout my new official operator parikshaa pay payment payments press pricing privacy profile search security settings signin signup staff status support team terms test tests verified verify www candidate interview interviews offer offers refund refunds billing report email mail feedback".split(" ");

/**
 * How an address looks at a glance: without its dashes, and with the signs that pass for a letter read as that letter. The
 * same rule as `hire_looks` (migration 0162), which holds companies' addresses and names apart.
 */
const PASSES: Readonly<Record<string, string>> = { "0": "o", "1": "i", l: "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b" };
const looksOf = (address: string): string => address.replace(/[^a-z0-9]/g, "").replace(/[01l34578]/g, (c) => PASSES[c]!).replaceAll("rn", "m").replaceAll("vv", "w");
const OURS = new Set(RESERVED.map(looksOf));
/** Our name anywhere in it, or our name with one letter more, less or other. "Pariksha" is a word: with more beside it, it is anyone's. */
function passesForUs(address: string): boolean {
  const looks = looksOf(address);
  const name = "parikshaa";
  if (OURS.has(looks) || looks.includes(name)) return true;
  if (Math.abs(looks.length - name.length) > 1) return false;
  let start = 0;
  while (start < looks.length && looks[start] === name[start]) start++;
  let end = 0;
  while (end < Math.min(looks.length, name.length) - start && looks.at(-1 - end) === name.at(-1 - end)) end++;
  return Math.max(looks.length, name.length) - start - end <= 1;
}

/** The address as it is kept, or why it cannot be. */
export function readAddress(typed: string): { readonly address: string } | { readonly problem: string } {
  const address = typed.trim().toLowerCase();
  if (address.length < 3 || address.length > 40 || !ADDRESS.test(address)) return { problem: "Use 3 to 40 letters, digits and single dashes, beginning with a letter" };
  if (/^pkc(?:-|$)/.test(address) || passesForUs(address)) return { problem: "This address is kept for Parikshaa. Choose another" };
  return { address };
}

export interface MyPlace extends CompanyPlace {
  /** Whether it can take an address now: it has none, and Parikshaa has verified it. */
  readonly mayChoose: boolean;
}

export interface HirePlaceOptions {
  readonly store: HirePlaceStore;
  readonly identity: Pick<IdentityStore, "getOrganisation">;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
}

export class HirePlace {
  readonly #o: HirePlaceOptions;
  readonly #now: () => number;

  constructor(o: HirePlaceOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  #require(actor: Actor, permission: Permission): void {
    if (!can(actor, permission)) throw new Forbidden(permission);
  }

  async #verified(orgId: OrgId): Promise<boolean> {
    return (await this.#o.identity.getOrganisation(orgId))?.verified != null;
  }

  async mine(actor: Actor): Promise<MyPlace> {
    this.#require(actor, "hire:review");
    const place = await this.#o.store.place(actor.orgId);
    return { ...place, mayChoose: place.address === null && (await this.#verified(actor.orgId)) };
  }

  async save(actor: Actor, input: { readonly city: string; readonly people: number | null }): Promise<MyPlace> {
    this.#require(actor, "hire:manage");
    const city = input.city.replace(/\s+/gu, " ").trim();
    // Letters of any script, and a PIN code's digits at most: no phone number. A dot with a letter right after it is how a link looks.
    if (city.length > 80 || (city !== "" && !/^[\p{L}\p{M}\p{N} .,'’()&-]+$/u.test(city)) || /\.\p{L}/u.test(city) || city.replace(/\P{Nd}/gu, "").length > 6) throw new HireRefused("invalid", "Write only the city, in 80 characters at most: no links or phone numbers", ["city"]);
    await this.#o.store.save(actor.orgId, { city, people: input.people }, new Date(this.#now()));
    await this.#o.recordAudit(actor, "hire.place_saved", actor.orgId, { city, people: input.people });
    return this.mine(actor);
  }

  async choose(actor: Actor, typed: string): Promise<MyPlace> {
    this.#require(actor, "hire:manage");
    // Once and for good: a person's to say, never an integration's.
    if (actor.kind !== "user") throw new Forbidden("hire:manage");
    if (!(await this.#verified(actor.orgId))) throw new HireRefused("conflict", "You can pick an address once Parikshaa has verified your company", ["not_verified"]);
    const read = readAddress(typed);
    if ("problem" in read) throw new HireRefused("invalid", read.problem, ["address"]);
    const out = await this.#o.store.choose(actor.orgId, read.address, new Date(this.#now()));
    if (out === "has_one") throw new HireRefused("conflict", "Your company has its address. Write to us to change it", ["has_one"]);
    if (out === "taken") throw new HireRefused("conflict", "Another company has this address, or a name too like it. Choose another", ["taken"]);
    await this.#o.recordAudit(actor, "hire.address_chosen", actor.orgId, { address: read.address });
    return this.mine(actor);
  }
}
