/**
 * The families of problems (owner, 28 and 29 Dec 2026): each has a page of its own in Learn, one design for all, and no
 * page lists or counts another's. DSA Problems (screen `practice`), ML Problems (`ml`), Web Problems (`web`),
 * FDE Problems (`fde`: forward deployed engineering, its problems of every kind: Python, SQL, servers, choice questions),
 * LLD Problems (`lld`: low-level design, classes written in four languages, and choice questions),
 * HLD Problems (`hld`: system design, its code problems, choice questions and numbers to work out).
 *
 * A problem's family is told by its address alone: the content build refuses a problem of a track in
 * docs/content/curriculum/language-tracks.json whose slug does not start with that track's `prefix`, so the prefixes of
 * the tracks marked `"family": "ml"`, `"web"`, `"fde"`, `"lld"` or `"hld"` are the whole rule, and nothing has to be read to know it (a list has
 * over 8,000 problems). Every other problem, a language's or SQL's too, is `dsa`. api problem-families.test.ts holds
 * these prefixes to that file.
 *
 * A new web track: give it `"family": "web"` and a `prefix` listed here, then run `node scripts/content-schemas.mjs`.
 */

export const PROBLEM_FAMILIES = ["dsa", "ml", "web", "fde", "lld", "hld"] as const;
export type ProblemFamily = (typeof PROBLEM_FAMILIES)[number];

/**
 * A piece of a page's list, asked for alone: a phone on a slow line is not sent eight thousand problems to show fifty.
 * `start` is the head of `code` with its totals, enough to draw the page; `code` the problems to write (on a site with
 * none, every one); `sql` the SQL ones among them; `questions` the rest: a choice to make, a number to work out.
 */
export const PROBLEM_PARTS = ["start", "code", "sql", "questions"] as const;
export type ProblemPart = (typeof PROBLEM_PARTS)[number];
/** How many problems `start` holds: the most a page of the list shows. */
export const START_PROBLEMS = 50;
/** The families that are not the default: what a list made for DSA leaves out. */
export type OwnFamily = Exclude<ProblemFamily, "dsa">;

/** How the slugs of a family's problems (and of its chapters and tracks) start. */
export const FAMILY_PREFIXES: Readonly<Record<OwnFamily, readonly string[]>> = { ml: ["ml-"], web: ["web-"], fde: ["fde-"], lld: ["lld-"], hld: ["hld-"] };

/** A problem's family, by its slug; a track's or a chapter's too. */
export function familyOf(slug: string): ProblemFamily {
  for (const family of ["ml", "web", "fde", "lld", "hld"] as const) if (FAMILY_PREFIXES[family].some((p) => slug.startsWith(p))) return family;
  return "dsa";
}

/** Each family's page in Learn. */
export const FAMILY_SCREEN = { dsa: "practice", ml: "ml", web: "web", fde: "fde", lld: "lld", hld: "hld" } as const satisfies Record<ProblemFamily, string>;

const PREFIX = /^[a-z0-9]+-$/;
/** The same rule in SQL, for a slug's column (`p.slug`): `'dsa'`, `'ml'`, `'web'`, `'fde'`, `'lld'` or `'hld'`. Only our own prefixes go in it. */
export function familySql(column: string): string {
  const starts = (family: OwnFamily) =>
    FAMILY_PREFIXES[family]
      .map((p) => {
        if (!PREFIX.test(p)) throw new Error(`not a slug's prefix: ${p}`);
        return `${column} LIKE '${p}%'`;
      })
      .join(" OR ");
  return `(CASE WHEN ${starts("ml")} THEN 'ml' WHEN ${starts("web")} THEN 'web' WHEN ${starts("fde")} THEN 'fde' WHEN ${starts("lld")} THEN 'lld' WHEN ${starts("hld")} THEN 'hld' ELSE 'dsa' END)`;
}
