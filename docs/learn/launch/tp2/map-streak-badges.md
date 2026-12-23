# TP2 map: streaks, days off, lighter day, badges, coins, coin store, levels, POTD

Read-only map, 23 Dec 2026, on `claude/learn-v2` @ `a9013656`. Items: TUF-PARITY-PLAN §2 rows 3 (flame), 69, 70, 71, and
the parts of 5 and 72 that read this data. Paths are under `packages/` unless they start with `docs/`. Everything below was
read in code; no test was run. Short names: `prep.ts` = `api/src/prep.ts`, `community.ts` = `api/src/prep-community.ts`,
`cstore` = `store/src/prep-community-store.ts`, `pstore` = `store/src/prep-store.ts`, `practice.ts` = `api/src/practice.ts`.

## 0. Headline

1. **Only coins, days off, store orders, contest ratings and the POTD schedule are stored.** Streak (current, longest),
   all 13 badges, progress to a badge and rating titles are computed on every read. No table says *when* a badge was
   earned, so there is no "new badge" event, no hand grant or revoke, and nothing to show once.
2. **There are two different streaks.** `/home` counts accepted submissions + finished lessons + days off
   (`prep.ts:653`). `/progress`, the public profile and the streak badges count accepted submissions only and **ignore
   lessons and days off** (`practice.ts:1339`, `community.ts:689`, `community.ts:735`). A learner who used a day off sees
   12 in the top bar and can miss the 7-day badge. TP2 needs one function first.
3. **Streak badges can be lost.** `progress.days` reads the last 400 days only (`store/src/practice-store.ts:1270`), so a
   100-day run older than that no longer counts as `longest`.
4. **Names are already public without opt-in.** Three OPEN routes return real names: `/leaderboard`
   (`api/src/practice-routes.ts:570`), `/coins/leaders` (`prep-routes.ts:1061`), `/rating` (`prep-community-routes.ts:494`).
   This breaks TP2's rule ("nobody shown unless they opted in") today; the old app's pages use all three.
5. **Bug, reachable from the console:** setting "Module finished" or "Track finished" to 0 makes requests fail (§6.1).
6. **MCQ count as solved problems** in badges, coins and the solve leaderboard; the owner's rule is code problems only (§6.2).
7. The store, its ledger and its order flow are solid (locked, idempotent, tested). Console and staff roles for it are thin.
8. In Learn v2 with default settings a learner sees **no** streak: `potd` and `plan` are off, so the flame hides (§4.1).

## 1. Stored or computed

| Thing | Stored? | Source |
|---|---|---|
| Day off | stored | `prep_freezes (org_id, learner_id, day, created_at)`, 0035:25. One row per IST day. App role has SELECT, INSERT only (0035:53): no update or delete |
| Coins | stored, append-only ledger | `prep_coins`, 0019:135 (`amount <> 0`, `UNIQUE (org, learner, key)`); balance = `sum(amount)`, no balance column |
| Store items, orders | stored | `prep_store_items`, `prep_store_orders`, 0021:70, :88; coupon kind + `per_month` 0042:68–75 |
| Contest rating | stored once per ended *practice* contest, on first read after it ends | `prep_ratings`, 0021:111; `community.ts:567` |
| POTD schedule | stored | `prep_potd (org_id, day, problem_id)`, 0019:74. Editable in place, no history |
| Lesson done | stored | `prep_lessons_done`, 0019:85 |
| Freezes a month, coin rules, daily cap | stored setting | `learn_settings` 0097; `core/src/learn-config.ts:74`, defaults `:148` |
| Current / longest streak | **computed** | `streaks()` `practice.ts:415` |
| Badges, their progress | **computed** | `#achievements` `community.ts:729` |
| Rating title (Newbie … Grandmaster) | **computed** | `titleOf` `community.ts:106` |
| POTD solved on its day | **computed** | first accepted submission's IST day == the scheduled day, `prep.ts:1383–1389` |
| Streak coin ladder, experience coins, contest rank coins | **code constants** | `prep.ts:73`; `community.ts:49`, `:51` |

There is no learner "level" beyond rating titles. "Level" elsewhere means problem difficulty names (`levelNames`) or plan level.

## 2. Rules as they are today

### 2.1 Streak and days off
- **Day** = IST date: `istDay` (`practice.ts:444`, +5:30) and `AT TIME ZONE 'Asia/Kolkata'` in SQL. The two agree.
- **What keeps a day (`/home`):** any submission with `status = 'passed'` that day, of any kind (code, SQL, MCQ, numeric), a
  re-submission of an already solved problem included; or a lesson marked done for the first time that day.
- **What does not:** opening the page (check-in coin only), revision, a lesson quiz (`prep.ts:571`, no submission row), a
  sprint quiz, Run, a proctored contest (its submissions are exam events, not `practice_submissions`).
- **Walk:** back from today, or from yesterday if today is empty; frozen days are stepped over and add nothing (`practice.ts:415–441`).
- **Day off:** `POST /streak/freeze` (`prep-routes.ts:790` → `prep.ts:748`). Today only, no undo, `freezesPerMonth` (default 2,
  0–31 in settings) per IST calendar month, no carry-over. Same day twice is a no-op. It is allowed after today is
  already kept, so a learner can waste one. Open tasks move on (`reschedule`), and no reminder goes
  (`store/src/prep-engage-store.ts:136`). There is no automatic protection for a missed day and no earned or bought days off.
- **Lighter day:** `LighterDialog` (`web/src/learn/LearnPlan.tsx:1219`): a day off, or fewer minutes from now on (this changes
  the whole plan via `PATCH /plan`, not only today). Only reachable from My plan, which is off by default.

### 2.2 Coins
| Rule | Pays | Key (paid once) | In the daily cap | Set in console |
|---|---|---|---|---|
| `checkin` | 1 | `checkin:<day>` | yes | yes. Paid by `GET /home` (`prep.ts:689`): a read that writes |
| `solve` | 10 / 15 / 20 | `solve:<problem>` | yes | yes |
| `solve_after_solution` | half | same `solve:` key | yes | follows solve; only tutor hint level 4 halves it (`prep.ts:673`) |
| `potd` | 5 | `potd:<day>` | yes | yes; needs a *first* solve (`prep.ts:669`) |
| `lesson` | 5 | `lesson:<id>` | yes | yes |
| `quiz` (sprint) | 20 | `quiz:<plan>:<sprint>` | yes | yes |
| `module` / `track` | 100 / 1000 | `module:<id>` / `track:<id>` | **no** | yes (0 breaks, §6.1) |
| `streak` | 50 / 250 / 1000 / 5000 at 7 / 30 / 100 / 365 | `streak:<days>`, once in a lifetime | **no** | **no** |
| `experience` | 100 | `exp:<id>` | no | no; paid when staff publish (`community.ts:814`) |
| `contest_rank` | 100, 75, 50, 30, 30, 20 ×5 | `contest_rank:<contest>` | no | no |
| `store`, `store_refund` | −price, +price | `store:<order>`, `store-refund:<order>` | no | — |
| `grant` | — | — | exempt (`prep.ts:88`) | **nothing writes it**; only a label exists (`web/src/practice/prep-text.ts:259`) |

- Cap: 300 a day by default (`#pay`, `prep.ts:624`). At the cap the payment is cut. A part-paid key is spent and a zero-paid
  solve or lesson is never paid later, since it is only offered on the first solve.
- Milestones (`#milestones`, `prep.ts:636`) run **only after a first solve or a first lesson done**. A streak kept by
  re-solving reaches day 7 without paying until the next first solve; if the streak breaks before that, it is never paid.
- Only the server writes coins, in the staff scope; learners have SELECT on their own (0019 `prep_coins_own`).

### 2.3 Badges (13, all computed, `community.ts:740–754`)
`first_solve`, `solved_10/50/100/250`, `first_hard`, `streak_7/30/100`, `first_contest`, `podium` (rank ≤ 3 of ≥ 3),
`rating_1600`, `storyteller`. Each is `{id, have, need, earned}` with no category, date, art or text.
- Served inside `GET /rating` (`me.achievements`) and, earned ids only, in the public profile. There is no badges route.
- Card: `GET /practice/:site/achievements/:id/card` (`prep-community-routes.ts:573`), SVG in en or hi, names in
  `api/src/achievement-card.ts:11–25`, and repeated in `web/src/practice/community-text.ts:138–150` and `:284–`.
- `first_hard` looks only at problems still published (`community.ts:732`), so unpublishing one can take that badge back.
- No POTD badge and no subject-completion badge exist. Contest badges read practice contests only, not proctored ones.

### 2.4 Coin store
- Items: `plus`, `coupon` (given at once), `digital`, `physical` (placed, then staff close). Price, stock, per learner, per IST
  month, on sale. **No picture, size/variant, or badge/day-off kind**, and `price_coins ≥ 1` (0021:78), so a milestone gift that
  costs nothing cannot be an order today.
- Spend: `redeem` (`cstore:649`) in one transaction: locks the learner and the item, checks stock, limits and balance, then writes
  order + ledger + stock + Plus or coupon. Refusals: `no_item`, `sold_out`, `limit`, `month_limit`, `coins`.
- Account must be 14 days old (`STORE_MIN_AGE_DAYS`, `community.ts:83`), a constant.
- Address: free text ≥ 10 characters for `physical` (`community.ts:553`); max 1000 in the DB. Blanked only when the account is erased.
- Order states: `placed → fulfilled | cancelled` (`closeOrder`, `cstore:736`). Cancelling returns coins and stock once. No
  "approved", "packed" or "shipped", no courier or tracking field, no reopen.

### 2.5 POTD
- `GET /potd?month=` (open): today, calendar, days off (`prep.ts:1363`). `home.potd` and the problem page's `isPotd` reuse it.
- Staff set a day or bulk fill (`setPotd` `prep.ts:1593`, `fillPotd` `:1609`), window 30 days back to 60 ahead. `setPotd` checks
  only the date's form, so any past day can be changed, which rewrites who "solved on the day".
- A learner who solved the problem before its day gets no POTD coins and shows as `late`; that must be decided before POTD badges.

## 3. API, store, permissions

| Route | Who | Where |
|---|---|---|
| `GET /home` (streak, longest, coins, check-in, freezesLeft, frozenToday, potd) | learner | `prep-routes.ts:333` → `prep.ts:686` |
| `POST /streak/freeze` | learner | `prep-routes.ts:790` |
| `GET /coins`; `GET /coins/leaders` | learner; **open** | `prep-routes.ts:1043`; `:1061` |
| `GET /potd` | open | `prep-routes.ts:1010` |
| `GET /store`; `POST /store/:item/redeem` | open; learner | `prep-community-routes.ts:463`; `:472` |
| `GET /rating` (board + my badges) | **open** | `prep-community-routes.ts:494` |
| `GET, PUT /profile`; `GET /u/:username` | learner; open if public | `prep-community-routes.ts:523`, `:533`; `:543` |
| `GET /progress`; `GET /leaderboard` | learner; **open** | `practice-routes.ts:562`; `:570` |
| `GET, PUT /practice-admin/learn-config` | staff; PUT `org:manage` | `api/src/learn-settings-routes.ts` |
| `GET /practice-admin/store/items` | `exam:read` | `prep-community-routes.ts:855` |
| `POST, PUT …/store/items`, `GET …/store/orders`, `POST …/orders/:id/close` | `org:manage` | `:860–:920` |
| `GET /practice-admin/potd`; `PUT …/:day`, `POST …/fill` | `content:read`; `content:publish` | `prep-routes.ts:1187`; `:1204`, `:1238` |

- Store methods: `freezes`/`freeze` `pstore:704`/`:714`; `award` `:853`; `coins` `:864`; `earnedSince` `:881`; `coinLeaders`
  `:892`; `potd`/`setPotd` `:558`/`:569`; solve leaderboard `store/src/practice-store.ts:1317`; `progress` `:1254`.
- Audit: `prep.store_item_created|changed`, `prep.store_order_fulfilled|cancelled`, `prep.potd_set`, `prep.potd_filled`; settings
  saves are audited too. Reading orders (names, emails, addresses) is not.
- **Roles:** `org:manage` is the owner's alone (`staff-auth.ts:141`) and is **not** in `NEEDS_TWO_FACTOR` (`:208`). Finance and
  Moderator do not exist. A new role touches: `store/src/identity-store.ts:19–31`, the `staff_users_role_check` CHECK (0076:44),
  `api/src/schemas.ts:707`, `GRANTS` in `staff-auth.ts:140`, console `api.ts:62–73` and `components/Admin.tsx:28`, `:39`, `:44`.
- **Erasure:** `eraseLearner` (`practice-store.ts:744`) + `prep_erase_study` (0054:11) delete days off, coins, ratings, profile and
  blank addresses. New TP2 learner tables must be added to one of them, and to the table list in `prep.test.ts:640`.
- **Reminder:** `digest` (`prep.ts:731`) → `prep-engage.ts:163` puts the streak in the email and push, linked to the old `/home`.
- **Analytics:** daily active learners read `prep_coins` as activity (`prep-engage-store.ts:67`). Check-in set to 0 would lower
  that number, and backfilled or granted coin rows would raise it for the day they are dated.

## 4. Screens

### 4.1 Learn v2 (`web/src/learn`)
| Screen | What it shows | Where |
|---|---|---|
| Top bar flame | `home.streak`; links to `potd`, else `plan`; hidden signed out, or when both are off | `top-streak.tsx:16`, drawn `LearnApp.tsx:678` |
| Aaj rail (full app only) | streak, days off left, POTD | `Aaj.tsx:385`, `:417–424` |
| Launch Aaj | POTD card if on; **no streak, coins or badges**; it does not call `/home` | `LearnToday.tsx:27–55` |
| POTD page | hero, countdown, current/longest streak, days off left, month calendar | `LearnPotd.tsx:122`, `:213`; `potd-card.tsx` |
| Lighter day | §2.1 | `LearnPlan.tsx:1219` |
| Coins | "+n coins" after a solve, a lesson, an aptitude answer. **No balance, history or store** | `LearnWorkspace.tsx:1412`, `:1533`; `LearnLesson.tsx:722`; `LearnAptitude.tsx:679` |
| Profile, Community | stubs: ids only | `screens.ts:91`, `:96` |

- There is no achievements, badges, rewards or leaderboard screen, and no such id in `LEARN_SCREEN_IDS` (`learn-config.ts:34`).
  Adding one touches that list, `screens.ts` and the tests that hold them equal. An older saved setting is safe: `normalizeLearnConfig`
  appends an unknown screen with its default state.
- With check-in only in `/home`, and `/home` read only by the flame, Aaj, POTD and plan, **a learner who uses only
  Learn v2 under default settings never gets the check-in coin**.
- `/home` loads the tracks, briefs, progress, plan, cards and POTD to show one number in the top bar. The speed lane owns that;
  TP2 should offer a small streak read instead of adding fields to it.

### 4.2 Old practice app (`web/src/practice`, en + hi)
| Page | Where |
|---|---|
| Home: streak chip, "Take today off", coins chip, check-in note | `PrepPages.tsx:89`, `:144–155` |
| `/coins`: balance, rules, history, coin leaders | `PrepPages.tsx:1911` |
| `/store`: items, address form, my orders | `CommunityPages.tsx:529` |
| `/rating`: rating history, badges with progress, share card, profile settings, board | `CommunityPages.tsx:629` |
| `/u/<name>`: public profile with streak and earned badges | `CommunityPages.tsx:931–945` |
| `/progress`: streak, longest, heatmap; `/leaderboard`: names by solved | `PracticeApp.tsx:1209`, `:1296`; `:1357` |

- `/leaderboard` is a main nav link there (`PracticeApp.tsx:390`), signed out too.
- The coin rules line is fixed text ("Visit: 1 a day · Solve: 10, 15 or 20 …", `prep-text.ts:243`, `:630`); only the cap is live. It is
  wrong as soon as staff change a rule. The history also shows the raw words `quiz` and `contest_rank` (list at `PrepPages.tsx:1916`).

### 4.3 Console (`console/src`)
| Page | What | Where |
|---|---|---|
| Commerce → Coin store | add an item, switch it on or off, orders with "Mark sent" / "Cancel" | `components/CommunityAdmin.tsx:533`; tab `learn-nav.ts:66` |
| Site settings → Learn settings | days off a month, coins per step, cap, count floor | `components/LearnSettings.tsx:53`, `:197` |
| Content → Problem of the day | 21 days + bulk fill | `components/PrepAdmin.tsx:484`, `PotdFill.tsx` |
| Learners | name, email, joined, solved, submissions, last active; **no learner page** | `components/Practice.tsx:970` |

- An item cannot be edited in the console beyond on/off, though the API allows it (`PUT …/items/:id`).
- Closing an order always sends an empty note (`CommunityAdmin.tsx`, `closeStoreOrder(id, to, "")`), so no reason or tracking
  number reaches the learner. No confirm step, filter, paging (2,000 newest) or CSV.
- `POTD` help text says "pays five coins more" (`PrepAdmin.tsx:484`), also fixed.
- **Missing:** badge catalogue, give/take a badge, streak fix, coin grant, milestones, learner view of coins and streak.
- Tabs need `exam:read` except Learn content and learners (`learn-nav.ts` `tabAllowed`), so a Finance person without it would see no tab.
- Budgets (`bundle-budget.json`): console `index-*.js` 190, web `index-*.js` 153, `LearnSettings-*.js` 4, `CommunityPages-*.js` 12 KB gz.
  New pages should be lazy chunks with their own lines.

## 5. Tests that hold today's behaviour

- API `prep.test.ts`: `:183` check-in, `:201` lesson, `:226` solve + POTD, `:319` module coins and the open leaders' names,
  `:410` month calendar, `:491` two days off, `:622` erasure. `prep-community.test.ts`: `:277–366` store, `:368` ratings + badges,
  `:470` cards. `practice.test.ts`: `:317` progress, `:599` `streaks()`. `learn-settings.test.ts`: `:70` defaults equal `COINS`,
  `:120` site rules. `prep-potd-fill.test.ts`.
- Store: `prep-store.test.ts:349` coins, `:81` POTD; `prep-community-store.test.ts:217`, `:264` store; `practice-store.test.ts:334` leaderboard.
- Web: `learn/search.test.tsx:193` flame, `LearnPotd.test.tsx`, `LearnPlan.test.tsx:319` day off, `Aaj.test.tsx:136`; old app
  `PrepPages.test.tsx:432`, `CommunityPages.test.tsx:272`, `:310`, `:340`, `:404`. Console: `CommunityAdmin.test.tsx:160`, `App.test.tsx:1109` (tab names).
- e2e: `practice.spec.ts:54` **ends on the public leaderboard**, `:206` axe on `/store`, `/coins`; `prep-flows.spec.ts:172` redeem;
  `learn-practice.spec.ts:34`, `:124`; visual `/potd` (`e2e/visual/learn.visual.ts:214`, `:312`).
- **Untested:** `streaks()` with days off by itself, the daily cap being reached, streak milestone coins, a 0 milestone, lessons in the
  `/progress` streak, the 400-day edge, two submissions at once against the cap.
- `web/src/learn/feature-names.test.ts` bans "shield(s)" and other names in web, console, brand and API strings.

## 6. Gaps and risks

### 6.1 Bugs to fix in TP2
1. **0-coin milestone fails the request.** `#pay` skips the cap for milestones and calls `award` with `amount` 0; `prep_coins` has
   `CHECK (amount <> 0)`. Settings allow 0 (`LEARN_CONFIG_LIMITS.coin.min`). After a module is complete, each later first solve or lesson
   done would answer an error *after* the submission or lesson was saved. Found by reading, not run. Fix: return `NONE` when `pay <= 0`.
2. **Two streaks** (§0.2) and the **400-day window** (§0.3). Use one server function for every surface.
3. **Milestone coins depend on a trigger** (§2.2). Check streak milestones on every kept day, against the longest run.
4. **Public names** (§0.4): gate `/leaderboard`, `/coins/leaders`, `/rating.board` behind the admin switch and the opt-in. This changes the
   old app, `openapi.json`, `practice.spec.ts:54` and the tests above. The practice contest scoreboard shows names too; the owner should
   say whether entering a contest counts as opting in.
5. **Fixed copy** for coin rules (§4.2, §4.3), "Two days a calendar month" in the API description (`prep-routes.ts:795`).

### 6.2 "Problems = code problems only"
`solved`, `first_hard`, solve coins, `leaderboard` and streak days all include `mcq` and `numeric`. Reuse `CODE_PROBLEM_SQL`
(`store/src/learn-catalog-store.ts:112`) and `subjectOf` (`practice.ts:384`). Decide: do MCQ still pay coins, and do they keep a streak?
Counting code only will take `solved_*` badges away from some learners unless earned ones are stored first.

### 6.3 Who can cheat, and how
| Way | Today | Worth closing before real rewards |
|---|---|---|
| Send the same accepted code daily | keeps the streak for ever, no new work | yes: count a day on a *first* solve, a lesson, or a due revision |
| Mark lessons done by script | `POST /lessons/:l/done` checks nothing: 5 coins and a streak day each, then **100 per module and 1,000 per track outside the cap** | yes: the largest hole |
| Guess an MCQ | four tries at most for four options (rate limit 10, then 1 per 5 s, `practice.ts:521`), full 10–20 coins; the editorial opens after 3 wrong | yes, or pay MCQ nothing |
| Read the editorial, then submit it | opens after 3 failed submissions (`practice.ts:91`); full coins, only tutor hint 4 halves them | maybe |
| Many accounts | sign-up limit per IP (burst 20); email check only if the site asks for it (`practice-identity.ts:110`); 14 days before spending | yes for goods: verified email + staff check |
| Submissions at the same moment | `earnedSince` then `award` without a lock: can pass the cap by a few | low |
| Client clock | not used: server IST day everywhere | no |
| Two days off at once | one row a day, so the month's limit holds | no |
| Staff | the owner can edit past POTD days and rules; no coin or streak edit exists yet, so new manual fixes need reason + audit | yes |

### 6.4 Backfill for stored badges and rewards (0101)
- Solve badges, `first_hard`, `storyteller` and contest badges can be rebuilt with real dates: `min(created_at)` of accepted submissions,
  `published_at`, `prep_ratings.rated_at`.
- Streak badges: rebuild from *all* `practice_submissions` + `prep_lessons_done` + `prep_freezes`, not `progress()` (400 days).
- POTD badges: from today's schedule only, since earlier edits are not recorded.
- Backfill must be idempotent, must not announce old badges as new, and should not pay coins. `streak:<days>` keys already exist for paid
  milestones: a new ladder with other days starts new keys, so decide whether past runs qualify.
- Do it in batches from a job, not inside the migration (each file is one transaction, `store/src/migrate.ts:45`).

### 6.5 Migration notes
- The runner applies any file whose name is not recorded (`migrate.ts:31–49`). 0106 is already on live databases, so there 0101/0102 run
  *after* it, but *before* it on a new one. 0101/0102 must not depend on 0106/0107, nor the reverse.
- 0106 was reserved for contest rating (plan §4) but is now `0106_contest_classroom.sql`, and 0107 (aptitude) goes to speed: TP6 and TP7
  need new numbers. Tell the coordinator.
- 0101 likely needs: badge catalogue (category, rule, threshold, words, art, on/off), earned badges (when, source auto/staff, reason,
  revoked, seen), milestones and claims, columns on `prep_freezes` for staff/earned days, a `badge` item kind, the role CHECK for Finance and
  Moderator, and erasure. Tenant policies as 0097.

### 6.6 Privacy
- `learners` holds no age or birth date (0013:35, 0015:7), so under-18s cannot be told apart: a leaderboard cannot be opened by age.
- `prep_profiles.public` (0044) is the only opt-in. It publishes a whole profile, so the leaderboard needs its own consent, default off.
- A display name is the sign-up name. Prefer the chosen username on any board.
- Addresses stay in `prep_store_orders` after delivery. Set a retention time, and show them to Finance only while an order is open.

## 7. What the mock and the TUF study show

**mock-v3** (`docs/learn/mock-v3/app/src`): streak and coin chips in the top bar (`ui/shell.tsx:358–365`); POTD page with streak, best
streak, "Coins from POTD" and a month grid with days off (`screens/compete.tsx:91–155`); Aaj rail streak + freeze (`screens/today.tsx:261`);
lighter day with **three** choices, new end date shown first (`today.tsx:52–59`; ours has two and no preview); the "streak kept" moment
(`today.tsx:121–129`, `ui/kit.tsx:870`); heatmap + best streak on the profile (`screens/profile.tsx:316`); streak in the admin learner page
(`admin/a-people.tsx:104`, `:238`).
**The mock has no badges, rewards path, leaderboard, coin store or achievements screen**, for learners or staff: these need design in our own
language first, in DESIGN-SYSTEM.md and the mock.

**DESIGN-SYSTEM.md:** `--coin` is the colour for coins and streak (`:84`); moments are limited to six, "streak kept" is one, "badge earned" is
not, and no confetti (`:386`); five states per screen (`:388`); real numbers only (§9). `Moment`, `Stamp` and `Diya` are in the mock but not
in `brand/src`, `web/src` or `console/src`.

**TUF-STUDY-DEC.md:** §2 (`:28–42`) three-page "new feature" modal; §13 (`:181–194`) Achievements with Leaderboard / Badges / Rewards: badges in four
groups each with count and "not started" state, own row always shown with the entry condition, fraud note above rewards; §16 (`:226`) badges on
the profile. Take the pattern only. Their streak ladder and goods must not be copied; **our coin ladder (7 / 30 / 100 / 365) is made of steps
that also appear in theirs**, so choose our own days when it moves to the console.

## 8. Reuse, and open questions

**Reuse:** `prep_coins` + `award` keys for any coin reward; `redeem`/`closeOrder` for fulfilment; `learn-config` for on/off switches and simple
numbers (it is public, so nothing private goes in); `achievementCard`; `rateEnded` for contest badges; the console's lazy-tab pattern
(`Practice.tsx:27–40`); the kit's `Dialog`, `Tabs`, `Ring`, `Meter`, `Empty`.

**For the coordinator or owner:**
1. What keeps a streak: first solve + lesson + revision, or any accepted submission as now? Do MCQ count?
2. If the streak rule becomes stricter, are existing streaks kept as they are up to the change day?
3. Does a missed day use a day off by itself, or only when the learner asks beforehand (as now)?
4. Can days off be earned (milestone) or bought with coins, and do they expire?
5. Our own milestone days, and whether each is once in a lifetime or once per run.
6. Are lesson-only modules worth 100 coins with no check that anything was read?
7. Do the old app's leaderboard, coin leaders and rating board go dark in TP2 with the same switch? (Recommended: yes.)
8. Finance: may it see learner emails, or only the name and address of an open order? Is two-step sign-in required to close orders?
