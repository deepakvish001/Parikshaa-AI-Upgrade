/**
 * Learn's settings (TUF-PARITY-PLAN §4 TP0 lane D, migration 0097): what a practice site's Learn shows and how its
 * engagement rules count, set by staff in the console ("Learn settings") and read by every learner's Learn.
 *
 * - `screens`: each side-bar screen of Learn (web `screens.ts`, `LEARN_SCREENS`) is on, off or "Soon", in the
 *   order the side bar lists them (within their group), and may need a signed-in learner.
 * - `launch`: the launch shell (web `launch.ts`): Aaj is the course's day, the account card has no profile, a
 *   lesson's way on is Courses.
 * - `freezesPerMonth`: days off a learner may take in a calendar month without breaking their streak.
 * - `coins`: what each step pays, and the day's cap (milestones are outside the cap and stay as they are until the
 *   rewards migration, 0101).
 * - `socialProofFloor`: a public count ("N online now", "plans made", the headline numbers) is hidden below it
 *   (DESIGN-SYSTEM §9: real numbers only).
 *
 * `DEFAULT_LEARN_CONFIG` is exactly what Learn did before the setting existed: launch mode, Aaj + Courses +
 * Contests on and every other screen off, 2 freezes a month, the coins of `api/src/prep.ts`. A site that never saved
 * the setting, a stored value from an older shape, and a Learn that cannot reach the API all read it (normalized).
 *
 * Pure and shared: the API checks and serves it, the console edits it, Learn reads it.
 */

/** Learn's side-bar screens, in the side bar's own order (web `LEARN_SCREENS`; screens.test.ts keeps the two the same). */
export const LEARN_SCREEN_IDS = [
  "aaj",
  "plan",
  "revision",
  "daily",
  "courses",
  "roadmap",
  "ai-track",
  "practice",
  "sheet",
  "sql",
  "aptitude",
  "potd",
  "ai-drill",
  "contests",
  "companies",
  "experiences",
  "build",
  "interview",
  "pramaan",
  "profile",
  "jobs",
  "lists",
  "notes",
  "community",
] as const;

export type LearnScreenId = (typeof LEARN_SCREEN_IDS)[number];

/** On: shown and opens. Soon: shown with a "Soon" mark, its page says it is coming. Off: not shown; its address opens the home screen. */
export const SCREEN_STATES = ["on", "soon", "off"] as const;
export type ScreenState = (typeof SCREEN_STATES)[number];

export interface LearnScreenSetting {
  readonly id: LearnScreenId;
  readonly state: ScreenState;
  /** Signed out, the screen asks the learner to sign in instead of showing itself. */
  readonly signIn: boolean;
}

export interface CoinRules {
  readonly checkin: number;
  readonly solveEasy: number;
  readonly solveMedium: number;
  readonly solveHard: number;
  readonly potd: number;
  readonly lesson: number;
  /** A sprint's quiz passed. */
  readonly quiz: number;
  readonly module: number;
  readonly track: number;
  /** The most a learner earns in a day, milestones aside. */
  readonly dailyCap: number;
}

export interface LearnConfig {
  readonly launch: boolean;
  /** Every screen of LEARN_SCREEN_IDS once, in the side bar's order. */
  readonly screens: readonly LearnScreenSetting[];
  readonly freezesPerMonth: number;
  readonly coins: CoinRules;
  readonly socialProofFloor: number;
}

/** The screens launch mode showed before this setting (web `launch.ts`, owner 30 Nov and 15 Dec 2026). */
const LAUNCH_ON: ReadonlySet<string> = new Set(["aaj", "courses", "contests"]);

export const DEFAULT_COINS: CoinRules = {
  checkin: 1,
  solveEasy: 10,
  solveMedium: 15,
  solveHard: 20,
  potd: 5,
  lesson: 5,
  quiz: 20,
  module: 100,
  track: 1000,
  dailyCap: 300,
};

export const DEFAULT_LEARN_CONFIG: LearnConfig = {
  launch: true,
  screens: LEARN_SCREEN_IDS.map((id) => ({ id, state: LAUNCH_ON.has(id) ? "on" : "off", signIn: false })),
  freezesPerMonth: 2,
  coins: DEFAULT_COINS,
  // Owner's decision pending (TUF-PARITY-PLAN §6 item 7); nothing shows a public count yet.
  socialProofFloor: 50,
};

/** The bounds a saved setting is held to. */
export const LEARN_CONFIG_LIMITS = {
  freezesPerMonth: { min: 0, max: 31 },
  coin: { min: 0, max: 100_000 },
  socialProofFloor: { min: 0, max: 1_000_000 },
} as const;

const COIN_KEYS = Object.keys(DEFAULT_COINS) as readonly (keyof CoinRules)[];

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isScreenId = (value: unknown): value is LearnScreenId => typeof value === "string" && (LEARN_SCREEN_IDS as readonly string[]).includes(value);
const isState = (value: unknown): value is ScreenState => typeof value === "string" && (SCREEN_STATES as readonly string[]).includes(value);
const whole = (value: unknown, min: number, max: number): number | null =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max ? value : null;

/**
 * What is wrong with a setting a person saves, in words the console shows; empty when it is right. Stricter than
 * `normalizeLearnConfig`: every screen once, every number whole and in bounds, at least one screen on.
 */
export function learnConfigProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The setting is not an object"];
  const problems: string[] = [];
  if (typeof input["launch"] !== "boolean") problems.push("launch: on or off");
  const screens = input["screens"];
  if (!Array.isArray(screens)) problems.push("screens: a list of every screen");
  else {
    const seen = new Set<string>();
    for (const [i, screen] of screens.entries()) {
      if (!isRecord(screen) || !isScreenId(screen["id"])) {
        problems.push(`screens[${i}]: not a screen of Learn`);
        continue;
      }
      if (seen.has(screen["id"])) problems.push(`screens: ${screen["id"]} is listed twice`);
      seen.add(screen["id"]);
      if (!isState(screen["state"])) problems.push(`screens: ${screen["id"]} is on, soon or off`);
      if (typeof screen["signIn"] !== "boolean") problems.push(`screens: ${screen["id"]} needs sign-in or not`);
    }
    const missing = LEARN_SCREEN_IDS.filter((id) => !seen.has(id));
    if (missing.length > 0) problems.push(`screens: ${missing.join(", ")} missing`);
    if (!screens.some((s) => isRecord(s) && s["state"] === "on")) problems.push("screens: at least one screen is on");
  }
  const f = LEARN_CONFIG_LIMITS.freezesPerMonth;
  if (whole(input["freezesPerMonth"], f.min, f.max) === null) problems.push(`freezesPerMonth: a whole number from ${f.min} to ${f.max}`);
  const coins = input["coins"];
  if (!isRecord(coins)) problems.push("coins: the coin rules");
  else for (const key of COIN_KEYS) if (whole(coins[key], LEARN_CONFIG_LIMITS.coin.min, LEARN_CONFIG_LIMITS.coin.max) === null) problems.push(`coins.${key}: a whole number from 0 to ${LEARN_CONFIG_LIMITS.coin.max}`);
  const p = LEARN_CONFIG_LIMITS.socialProofFloor;
  if (whole(input["socialProofFloor"], p.min, p.max) === null) problems.push(`socialProofFloor: a whole number from ${p.min} to ${p.max}`);
  return problems;
}

/**
 * Any stored or served value as a whole setting: what it has right is kept, the rest is the default. A screen it
 * does not list (one added to Learn after it was saved) comes after the ones it lists, as the default has it; a
 * screen it names that Learn no longer has is dropped. Never throws: null, a string, an older shape all give a setting.
 */
export function normalizeLearnConfig(input: unknown): LearnConfig {
  if (!isRecord(input)) return DEFAULT_LEARN_CONFIG;
  const screens: LearnScreenSetting[] = [];
  const seen = new Set<string>();
  if (Array.isArray(input["screens"])) {
    for (const screen of input["screens"]) {
      if (!isRecord(screen) || !isScreenId(screen["id"]) || seen.has(screen["id"])) continue;
      const fallback = DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === screen["id"])!;
      seen.add(screen["id"]);
      screens.push({
        id: screen["id"],
        state: isState(screen["state"]) ? screen["state"] : fallback.state,
        signIn: typeof screen["signIn"] === "boolean" ? screen["signIn"] : fallback.signIn,
      });
    }
  }
  for (const fallback of DEFAULT_LEARN_CONFIG.screens) if (!seen.has(fallback.id)) screens.push(fallback);
  // Nothing on would leave Learn empty: the default's screens instead.
  const shown = screens.some((s) => s.state === "on") ? screens : DEFAULT_LEARN_CONFIG.screens;
  const rawCoins = isRecord(input["coins"]) ? input["coins"] : {};
  const coins = Object.fromEntries(COIN_KEYS.map((key) => [key, whole(rawCoins[key], LEARN_CONFIG_LIMITS.coin.min, LEARN_CONFIG_LIMITS.coin.max) ?? DEFAULT_COINS[key]])) as unknown as CoinRules;
  const f = LEARN_CONFIG_LIMITS.freezesPerMonth;
  const p = LEARN_CONFIG_LIMITS.socialProofFloor;
  return {
    launch: typeof input["launch"] === "boolean" ? input["launch"] : DEFAULT_LEARN_CONFIG.launch,
    screens: shown,
    freezesPerMonth: whole(input["freezesPerMonth"], f.min, f.max) ?? DEFAULT_LEARN_CONFIG.freezesPerMonth,
    coins,
    socialProofFloor: whole(input["socialProofFloor"], p.min, p.max) ?? DEFAULT_LEARN_CONFIG.socialProofFloor,
  };
}

/** A count to show publicly, or null below the floor (DESIGN-SYSTEM §9: real numbers, hidden while small). */
export const socialProof = (count: number, config: Pick<LearnConfig, "socialProofFloor">): number | null => (count >= config.socialProofFloor && count > 0 ? count : null);
