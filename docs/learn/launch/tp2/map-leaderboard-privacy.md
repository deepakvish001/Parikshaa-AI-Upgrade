# TP2 map: leaderboards, public profile, learner privacy (#72, and the parts of #69/#70 that show to others)

Read-only map, 23 Dec 2026, `claude/learn-v2` at `a9013656`. Every claim below was read in code, not taken from the tracker; no tests or queries were run, so no timing is measured. Paths: API = `packages/api/src`, store = `packages/store/src`, mig = `packages/store/migrations`, core = `packages/core/src`, web = `packages/web/src`, mock = `docs/learn/mock-v3/app/src`.

## 0. Read first

1. **Real names are public today, with no opt-in.** Four routes need no sign-in and list learners by `learners.name`: `/leaderboard`, `/coins/leaders`, `/rating`, and a practice contest's scoreboard (§1). This already breaks the TP2 rule "nothing may show a learner to others unless they opted in". Hiding the new Learn screen does not close them: the routes answer whatever Learn's settings say.
2. **There is no streak leaderboard, and no stored streak.** What exists ranks by problems solved, by coins and by contest rating. A streak is computed per learner in TypeScript from their days. #72 needs a stored value to sort on.
3. **The site knows nobody's age.** Sign-up asks for name, email and password only. An adult declaration exists only on proctored-contest registrations.
4. **Account deletion leaves the learner's name on their discussion comments** (§5). Fix this before Discussion (#42) opens in Learn.
5. **There is no data export for learners.** Only Hire candidates have one.

## 1. Boards that exist

| Board | Route (all under `/practice/:site`) | Service | Store | Who can read | Name shown | Limit / cache |
|---|---|---|---|---|---|---|
| Problems solved | `GET /leaderboard`, `practice-routes.ts:569-584` | `practice.ts:1363-1367` | `practice-store.ts:1317-1331` | anyone (`security: OPEN`) | `learners.name` | top 100, no cache |
| Coins earned | `GET /coins/leaders`, `prep-routes.ts:1060-1075` | `prep.ts:1407-1411` | `prep-store.ts:892-907` | anyone | `learners.name` | top 100, no cache |
| Contest rating | `GET /rating`, `prep-community-routes.ts:494-510` | `prep-community.ts:596-611` | `prep-community-store.ts:760` (every rating row) | anyone | `learners.name` through `learnerNames` | top 100, no cache |
| Practice contest scoreboard | `GET /contests/:contest`, `practice-routes.ts:595-601` | `practice.ts:1388-1432`, `scoreboard()` `:447-481` | `practice-store.ts:1334-1346` | anyone | `learners.name` | whole field, kept 5 s (`BOARD_KEEP_MS`, `:95`) |
| Proctored contest board | `GET /proctored-contests/:slug/board`, `contest-learner-routes.ts:408-428` | `contest.ts:1979-2007` | `contest-store.ts:1334`, `:1364` | anyone for an "open" contest; else signed in, verified and eligible (`contest.ts:1322-1337`) | **chosen `display_name`** | pages of 100 (`contest.ts:109`), cached (`contest-board.ts`) |

Details that matter for TP2:

- Each row also carries the contest title and, only for a public profile, the username: `PrepCommunity.people` (`prep-community.ts:631-639`), wired in `assemble.ts:368-374`. The username is opt-in; the real name beside it is not.
- Rows have `you: true` for the viewer. No learner id or email is sent.
- **`/leaderboard` counts MCQs.** Its SQL counts any passed problem. The owner's rule (17 Dec) is code problems only; the shared filter is `CODE_PROBLEM_SQL` (`learn-catalog-store.ts:112`), already used by the public counts (`learn-counts-store.ts:37-39`).
- **Own rank:** `practice.ts:1330,1340,1359` builds a 5,000-row board on every `GET /progress` just to find one learner. Null past 5,000.
- **`GET /rating` writes.** It calls `#rateEnded` (`prep-community.ts:567-593`), which rates ended contests and **pays the prize coins**. `publicProfile` (`:674`) and `card` (`:711`) also call it. If TP2 closes `/rating`, something else must still trigger the payout.
- No league, weekly board, class board or college board exists in code. "League" is only an idea in `UX-BLUEPRINT.md:135`, `ALL-IN-ONE.md:82,88` and tracker row C2.
- **UI:** all of it is in the old practice app: `web/practice/PracticeApp.tsx:1357` (leaderboard), `CommunityPages.tsx:634-721` (rating), `PrepPages.tsx:1958-1972` (coins). Learn v2 has none; an unknown Learn address offers a link to the old app (`LearnApp.tsx:892-908`), so those pages stay reachable.

**Best pattern to copy: the proctored contest board.** It has a chosen name, unique in the contest (mig `0092:88`), checked by `displayNameProblem` (`core/contest.ts:247-258`: no invisible or direction characters, no mixed look-alike scripts), paging, the viewer's own row returned separately as `mine`, and rate limits per learner and per address (`contest-learner-routes.ts:50-53`).

## 2. Streaks, as a ranking value

- `streaks()` (`practice.ts:415-441`): IST days with an accepted submission; the streak is alive if today or yesterday is kept; frozen days neither count nor break it.
- **Three different answers for one learner:**

| Where | Freezes | Lesson-done days |
|---|---|---|
| Learn home, reminders, coin milestones: `prep.ts:653-656` | yes | yes |
| `GET /progress`: `practice.ts:1339` | no | no |
| Public profile and streak badges: `prep-community.ts:689`, `:735` | no | no |

  A board next to the top-bar flame (`web/learn/top-streak.tsx`, which reads `/home`) must use the `prep.ts` rule, or a learner sees two streaks.
- Days are read for the last **400 days** only (`practice-store.ts:1270`), so a longer streak is undercounted.
- A streak dies with no event: nothing is written on the missed day. A stored value needs its last kept day, and the board must filter on it.
- Marking a lesson done is one click (`prep-routes.ts:456-464`, `prep.ts:609-620`) and keeps the day alive. Fine for a private streak, easy to farm for a public rank or a real reward.

## 3. Public profile and cards

- **Table** `prep_profiles` (mig `0044`): `username`, `public` (default false), `bio` ≤ 200. Username unique per organisation. A learner's own scope may only read their row; the server writes it in the staff scope.
- **API** (`prep-community-routes.ts:523-571`): `GET`/`PUT /profile` signed in; `GET /u/:username` open, 404 unless public.
- **What a public profile shows** (`prep-community.ts:669-703`): username, **real name**, bio, join time, title, rating, last 10 contests with rank, solved by level, current and longest streak, earned badges, URL. Never the email (tested, `prep-community.test.ts:464`).
- **The consent text covers the profile only:** "Others see your name, title, rating, what you solved and your achievements" (`web/practice/community-text.ts:126`). It mentions neither streak nor a board, so `public = true` **cannot be reused as leaderboard consent**.
- **One switch for everything.** No per-section choice, no link-only mode, no expiry, no view log. The mock has all of these (§8).
- **Username checks** are the pattern only (`prep-community.ts:124,650-651`). No reserved words, no abuse filter, no change limit, no staff way to reset one.
- **Cards** (`achievement-card.ts`, route `prep-community-routes.ts:573-595`): signed in, own earned badge only. The card prints the real name, title and rating; the profile address only when public. The learner shares it, so this is their own act. It uses a purple gradient and Hindi/English text (`:58`), which predates the current design rules.
- **Search engines:** nothing marks `/u/…` as noindex. `ROBOTS=noindex` covers a whole deployment and is meant for staging (`vercel-output.ts:58-83`). The mock promises "Search engines do not list it".
- **Learn v2:** `profile` and `community` are placeholders (`LearnApp.tsx:910-925`), off by default (`core/learn-config.ts:146,187`). No Learn screen edits the profile setting.

## 4. Names shown to others

| Place | Name used | Learner's choice |
|---|---|---|
| Boards in §1 except proctored | account name | none |
| Proctored contest board | `display_name` for that contest | yes, per contest |
| Discussion comments | account name copied at posting (`practice.ts:1457`) | none |
| Peer solutions (setting off by default) | public username, else **account name** (`practice.ts:976-987`) | listing is a choice; the name fallback is not |
| Interview experiences, stories | account name or "Anonymous" (`prep-community.ts:463,505`) | yes |
| Public profile, cards | account name | yes (on/off) |

- Account name is only length-checked, 1–80 (`practice.ts:575`). It may hold direction marks, blanks or someone else's name; `displayNameProblem` is not applied.
- **Google sign-in can put part of the email on a board:** with no name in the claim, the account name becomes the text before `@` (`practice-identity.ts:229`).

## 5. Deletion and export (DPDP)

`DELETE /practice/:site/me` (`practice-routes.ts:377-396`) → `PracticeService.deleteAccount` (`practice.ts:648-651`) → `eraseLearner` (`practice-store.ts:744-772`) + the contest hook (`contest-wiring.ts:271`, `integrity.ts:798-821`).

| Data | On deletion |
|---|---|
| Name, email, password, sessions | replaced or revoked |
| Notes, tutor chats, reminders, push, reactions, announcement dismissals, targets, votes, **profile** | deleted |
| Plan, cards, lists, freezes, coins, credits, **ratings**, shared code, stories, flags | deleted by `prep_erase_study` (mig `0054:11-33`) |
| Interview write-ups | kept, author becomes "Anonymous"; the free text is not checked |
| Store orders | kept, address blanked |
| Contest names, guardian contacts | replaced or blanked; attempts erased when review allows |
| Practice submissions, **code included** | kept under the erased row, by design (`practice-routes.ts:383`) |
| **Discussion comments** | **untouched: `author_name` keeps the real name, and `practice.ts:1442-1449` serves it** |

- Boards drop an erased learner (`erased_at IS NULL` in both SQL boards; `learnerNames` filters too). Practice contest scoreboards show "Deleted account".
- `parikshaa_app` may already UPDATE `practice_comments` (mig `0013:209`), so the comment fix needs no new grant. Names left by accounts already deleted need one backfill statement in a migration.
- **The username is free again at once** (the row is deleted), so someone else can take over old links and mentions.
- **Rule for every TP2 table:** add it to erasure in the same PR. A table the app may DELETE from goes in `eraseLearner`; an append-only one goes in a new `prep_erase_study` (`CREATE OR REPLACE`). Any cached or snapshot board must drop the learner too.
- **Export:** none for learners. Hire's `/candidate/export` (`candidate-routes.ts:230`) is the pattern. The mock has "Download my data" (`mine.tsx:648-658`) and a staff "Export data (DPDP)" (`a-people.tsx:199`).
- `privacy.ts` and its routes (`privacy-routes.ts:61-118`) cover **exam candidates**, not Learn learners. No Learn privacy notice, consent record or grievance contact was found in code; `GO-LIVE.md:42` lists the legal pages as open.

## 6. Learners under 18

- `learners` has no birth year or adult flag (mig `0013:35-45`; the only later column is `email_verified_at`, `0015:7`). Sign-up body: `practice-routes.ts:326`.
- `contest_registrations.adult_declared` / `birth_year` (mig `0092:57-60`) are per contest, with a guardian consent flow. Useful rule to copy: once declared under 18, registering again as an adult is refused, `age_locked` (`contest.ts:1468-1472`).
- Recorded owner position for contests: under-18s appear in the public integrity record by username only (`CONTEST.md:1917-1921`; no public record page was found in code). No recorded decision covers a Learn leaderboard; `TUF-PARITY-PLAN.md` §4 TP2 and §6.6 hold it for the DPDP s.9 review.
- **Suggested default until that review:** the board is off. If it is switched on, opting in requires an "I am 18 or older" declaration, and a learner with any registration where `adult_declared = false` cannot opt in. Whether using that contest answer here is allowed is itself a question for the lawyer.

## 7. Organisation, class, indexes and cost

- **Organisation:** every query filters `org_id`, and row-level security adds a restrictive tenant policy. Boards read in the **staff scope** (`practiceStaff`), because learners may read only their own submissions. So RLS will not stop a missing opt-in filter: that filter belongs in the SQL itself, with a test.
- **`prep_ratings` is readable in full by any learner scope** (mig `0021:145`), signed out included. Only the server uses it, but new tables should not copy this policy.
- **Classes:** `classes` → `prep_cohorts` → `prep_cohort_members`, matched by **email** (mig `0064`, `0038:23-34`). Only a verified address counts (`classes.ts:231-234`). Staff alone see classmates (`class-store.ts:314-327`); a learner sees only their own row. A class board would be the first time classmates see each other, so it needs its own opt-in.
- **Existing indexes:** submissions `(org_id, learner_id, created_at DESC)`, `(org_id, problem_id)`, partial `(org_id, contest_id)` (mig `0013:131-133`); coins `(org_id, learner_id, created_at DESC)` (`0019:147`); ratings `(org_id, learner_id, rated_at DESC)` (`0021:123`). None is led by passed status or a rank value.
- **Cost, from the SQL:** `/leaderboard` aggregates all passed submissions of the organisation per request, and `/coins/leaders` the whole coin ledger. `people()` reads every rating row even to label one comment. These open routes are uncached, and the server's shared limiter covers only staff and attempts (`server.ts:628,653`), so signed-out callers can repeat them without limit.

**Shape that fits 0101 + 0102 (proposal):**

- **0101** (streak lane) stores one row per learner: `current`, `longest`, `last_kept_day`, updated on solve, lesson, freeze and staff fix. It should be the only source for the flame, badges and board.
- **0102** adds `learn_board_members (org_id, learner_id, display_name, adult_declared, notice_version, opted_in_at, hidden_at, hidden_by)`: primary key `(org_id, learner_id)`, unique `(org_id, lower(display_name))`, the learner reads only their own row. No row means not on the board; leaving deletes the row.
- The board query starts from `learn_board_members`, joins 0101 and filters `last_kept_day >= yesterday` (IST). Its cost follows the number who opted in, not all learners. Keep it in memory about 60 s per organisation; page it; drop the cache at once on leave, staff hide or deletion.
- The switch lives in `learn_settings.config`, so it needs no migration: `normalizeLearnConfig` fills a missing key with its default (`core/learn-config.ts:442-473`). Suggested key: `leaderboard: { state: "off" | "on", audience: "members" | "everyone", minStreak, minEntries }`, default off. Enforce it in the route, as `peerSolutions` does (`learn-engage-routes.ts:75`).
- The Achievements page needs a screen id in both `LEARN_SCREEN_IDS` (core) and `LEARN_SCREENS` (web); `web/learn/launch.test.ts` keeps them equal (`learn-config.ts:33` names a `screens.test.ts` that does not exist).
- `0106` is already taken (`0106_contest_classroom.sql`), although the parity plan gives it to contest rating.

## 8. What the references show

**`TUF-STUDY-DEC.md`** (pattern only; no copy, colours or ladder):

- §13 (`:181-194`): a top-3 streak podium, then rank / learner / streak rows with name and handle, 10 per page. Your own row is always pinned, with "–" when unranked and one line saying what gets you on. The lesson noted there: always show the learner's own place, and state the entry rule plainly.
- §16 (`:219-232`): public profile with heatmap, badges, topic counts, projects and a view count.
- §22 (`:310-327`): the learner can see their data and logins, with the danger zone set apart.

**mock-v3:**

- **No leaderboard, achievements or podium screen exists** in `registry.ts`, and `DESIGN-SYSTEM.md` has no section for one. TP2 must add it to the mock or DESIGN-SYSTEM first (`TUF-PARITY-PLAN.md` §3). Usable kit: `Tabs`, `Seg`, `Card`, `Avatar`, `Empty`, `Pager`, tables that become cards on a phone.
- Contest rank is shown only as the learner's own (`compete.tsx:246`, `:510-545`).
- **ShareModal** (`profile.tsx:98-184`): one-company link with expiry or public link, plus a toggle for each section. Certificates are always shown.
- DESIGN-SYSTEM §9: company links expire, the learner chooses what HR sees, every view is logged, phone hidden by default (`:360-361`); no invented user counts (`:358`); only 6 Moments and no confetti (`:386-387`), so a new rank gets no celebration.
- Community (`mine.tsx:314-423`) shows full names and a college group. Those are samples, not a decision to show names.
- Admin: learner page actions (`a-people.tsx:185-215`), mutes and bans with reason, term and appeal (`:590-625`). `ADMIN-PANEL.md` §1 gives Community to the Moderator.

## 9. What a board must not reveal

1. Email, phone, account name (unless typed as the board name), learner id, or an address part taken from the email.
2. College, class, city, age, or that someone is under 18.
3. Anyone who has not opted in, **including through gaps**: rank only among those who opted in. Ties share a rank.
4. Last-active time, today's activity or the exact last day. "Streak 12" already implies the learner was active today or yesterday; add nothing finer.
5. Freezes used, a broken streak, a staff fix, or why someone left or was hidden.
6. Paid plan, coins, reward orders, integrity cases or contest disqualification.
7. A small group: below `minEntries`, show "The board opens when more learners join".
8. A total ("of 1,104") below the floor. Use `socialProof(count, config)`.

The learner's own row goes only to them. An opted-out learner may see their own streak and "You are not on the board", nothing about others beyond the board itself.

**`socialProofFloor`:** default 50, "owner's decision pending" (`core/learn-config.ts:190-191`); `socialProof()` returns null below it (`:508`); staff edit it at `console/src/components/LearnSettings.tsx:210-213`. Used by home counts, topics, catalog and likes. **No board uses it.** It hides small public *counts*; `minEntries` protects *people*, so keep them separate settings.

## 10. Gaps and risks

| # | Gap or risk | Level | Where to fix |
|---|---|---|---|
| G1 | Real names on four open boards without consent (§1) | **High, live in code** | First TP2 lane: put the three site boards behind the same switch and opt-in; show "A learner" for others on practice contest scoreboards |
| G2 | Comments keep the real name after deletion (§5) | **High** | `eraseLearner` + backfill + test, before #42 opens |
| G3 | No age signal, no Learn privacy notice (§6) | **High** | Board off; 18+ declaration; lawyer review |
| G4 | No streak to rank by, and three streak rules (§2) | High | 0101 as the single source |
| G5 | `public` profile flag mistaken for board consent (§3) | High | Separate row and consent text, with version and time |
| G6 | No learner data export (§5) | Medium | TP5 or its own lane; new tables listed for it now |
| G7 | Email part as name; unchecked names (§4) | Medium | Board name typed by the learner, `displayNameProblem`, reserved words; never prefilled from the email |
| G8 | Costly, uncached, unlimited open reads (§7) | Medium | Opt-in table, cache, per-address limit; own rank without the 5,000-row read |
| G9 | Closing `/rating` also stops contest prize coins (§1) | Medium | Move `#rateEnded` to a sweep, or keep one safe trigger |
| G10 | Streak farming: lesson-done click, MCQ pass, many accounts | Medium | Decide what counts for a public rank; rewards need stricter rules |
| G11 | `/leaderboard` counts MCQs | Medium | `CODE_PROBLEM_SQL`, or retire the board |
| G12 | Freed username can be taken over; no staff reset (§3, §5) | Medium | Hold released names; Moderator hide/reset with audit |
| G13 | `/u/…` can be indexed (§3) | Medium | noindex on the page, before TP4 |
| G14 | `GET /practice-admin/learners` gives every learner's name and email to any role with `attempt:read`: author, invigilator, reviewer, viewer and recruiter as well as owner (`practice-routes.ts:795`, `staff-auth.ts:142-162`) | Medium | Narrower permission with the Support/Moderator roles |
| G15 | Finance and Moderator roles do not exist (`schemas.ts:707`, `staff-auth.ts:140-172`) | Known, planned | TP2 roles, with permission tests |
| G16 | No mock or design section for the board (§8) | Medium | Design step before the UI lane |

**Tests that assert today's open behaviour and will change:** `practice.test.ts:220-229,342`; `prep.test.ts:323-324`; `prep-community.test.ts:411-416`; `CommunityPages.test.tsx:311-355,404-414`; `e2e/tests/practice.spec.ts:120-122`; `e2e/screenshots/practice.shots.ts:252,361`. `e2e/src/contest-load.ts:240-241` calls `/rating` to trigger rating. A route change also needs `npm run openapi`.

**Tests to add:** signed out and not opted in → name absent from every board; switch off → route refuses even by direct call; leaving, staff hide and account deletion each clear the cached board; another organisation's learner never appears; under-18 registration cannot opt in; below `minEntries` shows no names; ties share a rank.

## 11. Questions for the owner

1. May G1 be closed now, ahead of the rest of TP2? It removes names from old-app pages people can open today.
2. When the board is switched on, who sees it: signed-in learners of the site (suggested) or anyone?
3. Does a day count for the public streak through any learning, or only an accepted **code** problem?
4. Is a class board wanted in TP2? Suggested: no; it needs separate consent and email-based membership.
5. Smallest group before names show (suggested 10), and the value of `socialProofFloor` (now 50).
6. For the lawyer: may under-18s appear at all, by board name only, with a guardian's consent; and may a contest's age answer be used to keep them off?
