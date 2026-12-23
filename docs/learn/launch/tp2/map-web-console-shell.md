# TP2 map: Learn v2 shell and console shell, as TP1 left them

Read-only map, 23 Dec 2026, on `claude/learn-v2` @ `a9013656` (TP1 merged). Every `file:line` was read in this checkout; nothing was
built or run, so chunk sizes are quoted from commits, not measured. Short paths: `learn/` = `packages/web/src/learn/`, `console/` =
`packages/console/src/`, `core/` = `packages/core/src/`, `api/` = `packages/api/src/`, `store/` = `packages/store/`, `mock/` =
`docs/learn/mock-v3/app/src/`. Rows are TUF-PARITY-PLAN §2.

## 0. Headlines

1. **Three open endpoints already show up to 100 learners' account names to anyone, with no opt-in and no switch:**
   `GET /practice/:site/leaderboard` (`api/practice-routes.ts:569`; names from `practice.ts:1363`, SQL `store/src/practice-store.ts:1317`),
   `GET /practice/:site/coins/leaders` (`api/prep-routes.ts:1060`; `prep.ts:1407`, `store/src/prep-store.ts:892`) and the board in
   `GET /practice/:site/rating` (`api/prep-community-routes.ts:494`; `prep-community.ts:596-610`). The old practice app draws all three
   (`web/src/practice/PracticeApp.tsx:1359`, `PrepPages.tsx:1915`, `CommunityPages.tsx:702`), and Learn's ⋯ menu links to that app
   (`learn/LearnApp.tsx:779`). A new board that ships "off" does not meet the "nobody shown unless opted in" rule while these answer.
   Close them in the same PR.
2. **The flame is not visible in the default launch settings.** `TopStreak` shows only when `potd` or `plan` is on
   (`learn/top-streak.tsx:20,23`), and both default to off (`core/learn-config.ts:146,187`).
3. **The flame reads `GET /home`, which has side effects:** it pays the day's check-in coin and moves undone plan tasks
   (`api/prep-routes.ts:333-340`). Showing the flame on every page through `/home` makes that call run on every page.
4. **There are no in-app notifications in Learn:** no bell, drawer, table or API. Only the old site's daily reminder (email and push,
   `api/prep-engage-routes.ts:56-215`; `web/src/practice/push.ts`). The mock's drawer is unbuilt.
5. **A Moderator or Finance role would see no Learn pages in today's console**, whatever the API grants: every Learn sidebar item asks for
   `content:read` (`console/App.tsx:507`), and the Discussion and Coin store tabs ask for `exam:read` (`console/learn-nav.ts:126`).
6. **Two-step sign-in guards only Learn content and contest records.** `org:manage` and `exam:write` (Learn settings, coin store, orders with postal addresses,
   announcements, hiding comments) are not in `NEEDS_TWO_FACTOR` (`api/staff-auth.ts:208-217`).
7. **TUF-PARITY-PLAN §4's migration table is stale:** `0106` is now `0106_contest_classroom.sql` (planned: contest rating) and `0107` is the
   speed lane's (planned: aptitude sets). 0101 and 0102 are free.

## 1. Learn settings (learn-config, 0097)

| Thing | Where | Note |
|---|---|---|
| Shape, defaults, limits, checks, reader | `core/learn-config.ts:34-60` ids, `:128-143` type, `:185-201` defaults, `:204-223` limits, `:404` `learnConfigProblems`, `:442` `normalizeLearnConfig` | Pure, shared by API, console and web |
| New optional keys without a migration | `TP1Key` `:242`, readers `:371`, `readTP1` `:386` | A missing key reads its default; a wrong one is named. TP2's scalars should copy this |
| Lane marker blocks | `:510-516` | A new key is the coordinator's |
| Table | `store/migrations/0097_learn_settings.sql` | One JSON row per organisation, at most 64 KB, one `version` for everything |
| Open read | `api/learn-settings-routes.ts:93` | Public, cached 30 s: **never put learner data, stock or address rules here** |
| Staff read / save | `:113` `exam:read`; `:123` `org:manage` | 409 `stale`; audit `learn.settings_saved`; no two-step sign-in. The audit's "what changed" is a hand list (`api/learn-settings.ts:88`): add each new key |
| Engagement keys today | `freezesPerMonth` (2), `coins` (10 numbers), `socialProofFloor` (50), `peerSolutions` ("off") | No streak rule, milestone, badge, leaderboard, reward or discussion key |
| Milestones still in code | `api/prep.ts:73` streak ladder, `:88` list outside the cap, `:649` payment | The config comment (`core/learn-config.ts:10-11`) says they wait for 0101 |

**Fit for TP2.** Scalars go in the config: `leaderboard: "off" | "on"` (default off, as `peerSolutions` `:199`), a discussion switch, whether
the flame shows. Lists that staff edit row by row and that hold ids learners earn against (milestones, badges, reward items) belong in 0101
tables: one shared `version` would make two staff conflict, and the config is a public payload.

**Staff's full-app flag.** `?learn_full=1` works on anyone's device (`learn/launch.ts:119`) and gives `FULL_CONFIG`: every screen on, all other
keys at their defaults (`:34-38`), the site's settings not read (`learn/screen-on.ts:16`). So a screen being off hides nothing private:
**the API must refuse** (403 `off`, as peer solutions do, `api/learn-engage-routes.ts:46,75`), and defaults must be the safe values.

## 2. Screens, launch mode, routes

- Registry `learn/screens.ts:67-97`: 24 screens in five groups (`today, learn, practice, career, mine` `:57-63`). There is no `achievements`,
  `leaderboard`, `badges` or `rewards` id. `profile` (`:91`, career) and `community` (`:96`, mine) exist but have no page.
- `LAUNCH_SCREENS` (`learn/launch.ts:47`) is derived from the defaults: `aaj`, `courses`, `contests`. Staff's saved settings decide what a
  site shows; `LAUNCH_SCREENS` is not a switch.
- In launch mode the account card is plain text with no profile link (`LearnApp.tsx:604-610`), and the phone has three tabs
  (`:989-993`); other screens are reached from the menu's sheet (`MoreSheet` `:1039`).
- Page pick: `LAZY` map (`LearnApp.tsx:83-95`), then `Page` (`:844`). Off sends to home (`launchRoute` `launch.ts:165`); Soon shows `SoonPage`
  (`:850`); `signIn` shows `SignedOut` (`:857`); a screen with no body shows a placeholder (`:910-926`).
- `feature-names.test.ts:15` fails on "shield(s)", "Planly", "Zen" and others in web, brand, console and API strings.

**Adding one screen id touches all of these:**

| # | File | What |
|---|---|---|
| 1 | `core/learn-config.ts:34` | the id, in side-bar order |
| 2 | `learn/screens.ts:67` | the screen; order pinned to 1 by `learn/launch.test.ts:130` |
| 3 | `learn/screens.ts:161` `SUB_ROUTE` | only if it has sub-addresses |
| 4 | `LearnApp.tsx:873-885` | **a branch for the sub-address: an unknown one falls through to `<Sheet>`** |
| 5 | `LearnApp.tsx:83` | lazy import and `LAZY` entry |
| 6 | `learn/data.tsx:129` `safeNext` | allow the slug, or signing in loses the way back (`roadmap/<hub>` is missing there today) |
| 7 | `console/components/LearnSettings.tsx:21` `SCREENS` | a typed `Record`, so a missing name fails typecheck |
| 8 | `api/learn-settings-routes.ts:46,64` | enums follow core; run `npm run openapi` |
| 9 | `bundle-budget.json`, visual shots | §6, §7 |

A saved setting without the new id puts it after the listed ones, off (`normalizeLearnConfig` `:458`), so nothing appears on deploy.
A console tab opened before the deploy gets a 422 ("missing") on save: deploy the API and console together, or say so.

## 3. Where the three new surfaces belong

### 3.1 Achievements page (rows 70, 71, 72)

- **Recommendation:** one screen `achievements`, group `mine`, first in it, default off, with sub-addresses `achievements/badges`,
  `/rewards`, `/leaderboard`; `achievements` itself opens Badges. The mock has no such screen, so DESIGN-SYSTEM.md (and the mock) need a
  short spec first (TUF-PARITY-PLAN §3 rule).
- Tabs: reuse brand `Tabs` + `TabPanel` (`brand/src/ui.tsx:149,200`) as the sheet does (`learn/LearnSheet.tsx:1049-1055`). `Tabs` has no
  href, so sub-addresses mean calling `go()` on change; `LearnHub.tsx:253` is the hand-made precedent. `TabPanel` keeps hidden panels
  mounted: mount the leaderboard only when chosen, so it is not fetched unseen.
- The Leaderboard tab is absent, not disabled, while the switch is off (pattern: `LearnWorkspace.tsx:551,555,559-562`). An address to it then
  opens Badges.
- Rewards ships empty: say so with `Empty` (`brand/src/kit.tsx:754`) and draw no locked placeholder goods.
- Also build the signed-out variant (`SignedOut` `data.tsx:673`) and the states (`Loading` `:630`, `Failed` `:640`, `Offline` `:660`).

### 3.2 Streak popover (rows 3, 69)

- **Slot:** `TopBar` renders `<TopStreak />` before the ⋯ menu (`LearnApp.tsx:678`), so TP2 edits only `top-streak.tsx` and its CSS. The
  top bar is not drawn on a problem's focus screen (`:365-388`) nor on sign-in and onboarding (`:391-421`).
- **Today:** a link with a count to `potd`, else `plan`. TP2 makes it a button with `aria-expanded` and a small non-modal dialog. Copy the ⋯
  menu's behaviour (`LearnApp.tsx:692-737`: outside press, Escape, focus back) and look (`learn.css:440-454`). There is no Popover in the kit.
- **Trap:** `.ln-top` has `backdrop-filter` and `z-index: 15` (`learn/learn.css:384-395`), so a `position: fixed` child is laid out against the
  56 px bar, and `Dialog`/`Menu` are not portaled (`brand/src/ui.tsx:52,263`). An absolutely placed popover works (clamp it to the phone's
  width). A phone sheet must be portaled (`CodeRun.tsx:249` does) or rendered by the shell, as `SearchDialog` is (`:459`).
- **Data:** add a light `GET /practice/:site/streak` (current, longest, last 7 days, freezes left, next milestone) with no check-in and no plan
  move, shown wherever the streak feature is on. `GET /home` already gives `streak`, `longestStreak`, `freezesLeft`, `frozenToday`
  (`api/prep-routes.ts:159-175`); the week and the next milestone are missing. Practising refreshes it: solves invalidate
  `["practice", site]` (`LearnWorkspace.tsx:981,1118`).
- "Take today off" already exists (`POST /streak/freeze`, `prep-routes.ts:789`) but only inside `LighterDialog` (`LearnPlan.tsx:1219`), which needs a
  plan. The popover is the place for a learner with no plan.
- Tests that change: `learn/search.test.tsx:193-222`, `e2e/tests/learn-practice.spec.ts:124` (both look for a **link**).

### 3.3 "New feature" modal (row 5)

- **Data:** 0098's table is one English line with an optional link (`0098_learn_announcements.sql:17-35`): no kind, slides or picture. Either
  (a) in 0101 add `kind text NOT NULL DEFAULT 'line'` and `slides jsonb` to it, reusing schedule, audience, version, console list and
  `learn_announcement_dismissals`; or (b) a new table. **Recommend (a).** Then `liveAnnouncement` (`core/learn-announcement.ts:160`) must pick
  one per kind, or a modal hides a banner.
- **Transport:** add `feature` beside `announcement` in the existing `GET /practice/:site/announcement` (`api/learn-announcement-routes.ts:67`):
  no new request, which the speed lane is cutting.
- **Place:** inside `LearnBanner` (its own lazy chunk, `LearnApp.tsx:44,444-446`), which loads the modal's chunk only when there is one. That
  costs the shell nothing and keeps the modal off focus, sign-in and onboarding pages, where the banner is not drawn.
- **Trap:** the banner sits under `<div className="ln-page" key={route}>` (`:441`), so it remounts on every move. Keep a "shown on this page
  load" flag outside the component. Open it only once the page has settled, and never over another dialog (search, "More", Sahayak's sheet) or
  on `contests`.
- **Closed:** on the device (`LearnBanner.tsx:23` `closedKey`, last 50) and on the server when signed in (`POST …/dismiss`). Always closable.
- **Pictures:** none can be uploaded today: the console's Pictures tab is hard-coded off (`console/components/Practice.tsx:51`), and the CSP
  allows only `'self' data: blob:` images (`api/page-headers.ts:57`). Use drawings from our own set, chosen by name; same for badge art.
- Kit: `Dialog` centre (32 rem; `brand/src/ui.css:39`). No blur behind it (`unslop.test.ts` "blurs nothing"). The pager is new code.

### 3.4 Home slots, profile, notices

- Launch Today: `learn/LearnToday.tsx:43-50`: main = course day, pins, popular topics; side = POTD, levels, promos. Full Today:
  `Aaj.tsx:187-188` and `AajRail` (`:385-480`), whose "This week" card already shows streak and freezes (`:417-425`). **Launch Today has no
  streak at all.** A small "next badge / next milestone" card fits after `LevelDonut` in both; it needs no shell edit.
- Promo cards can point at the new screen as they are (`promo-card.tsx:27`), once it is on.
- **Profile:** the Learn page does not exist (placeholder). `GET/PUT /practice/:site/profile` and `GET …/u/:username` do
  (`api/prep-community-routes.ts:523,533,543`); `/u/…` is not a Learn address (`launch.test.ts:111`) and opens the old site's page. TP4 owns
  the page (row 75), so TP2's leaderboard opt-in must live on the Leaderboard tab.
- **Telling a learner something happened:** `notify()` (`context.tsx:24`, one line above the page) and `DESIGN-SYSTEM.md:386`: "Moments" are
  limited to six, "streak saved by a freeze" among them, a badge earned **not**; no confetti. Announce a badge or a sent reward with the
  notice line, or change the design doc first. Do not build the bell in TP2.

### 3.5 Discussion (row 42), shell side only

- The problem pane's tabs are `Side` + a list (`LearnWorkspace.tsx:209,552-558,574`); `solutions` is the model (settings switch, lazy chunk,
  falls back when turned off). Five tabs exist when peers are on; a sixth needs a check at the pane's 300 px minimum (`:495`) and on phones.
- A lesson has no discussion slot; the place is under `ll-tools` (`LearnLesson.tsx:622`). `practice_comments` is per problem only
  (`0013_practice.sql:137-150`, `problem_id NOT NULL`).
- Comments show `learner.name`, the account name (`api/practice.ts:1457`), to signed-out visitors (`practice-routes.ts:534`, OPEN). Posting is the
  learner's own act, but the form must say which name shows. Peer solutions use the public username, **else the account name**
  (`practice.ts:981`); do not copy that fallback for the leaderboard.

## 4. Kit parts

| Need | Have | Missing |
|---|---|---|
| Modal, side sheet | `Dialog`, `Drawer` (`brand/src/ui.tsx:52,135`) | exit animation (`usePresence`, DESIGN-SYSTEM §6); a sheet from the bottom; a portal |
| Popover | patterns in `MoreMenu`, `Menu` (`ui.tsx:263`) | a component |
| Tabs | `Tabs`, `TabPanel` | tabs as links |
| Progress | `Meter`, `Ring`, `Donut` (`kit.tsx:637,595,666`) | milestone path (an `<ol>`, new) |
| Table | none in the kit: plain `<table>`, `data-label` cards on phones (`LearnProblems.tsx:682-740`, `LearnSheet.tsx:846`) | pager |
| Heatmap, badge art, podium, avatar | mock only (`mock/ui/kit.tsx:714` heatmap) | all; the heatmap is TP4's |
| Icons | `learn/icons.tsx`: `Flame :106`, `Lock :161`, `Snowflake :200`, `Users :66` | award, gift: add with `icon()`; a lucide import can split the chunk |

CSS guard (`console/unslop.test.ts`): no radial gradient, blur or glow, radius from the scale, letter-spacing from the token. Admin pages may
use the Learn kit because `Practice.tsx:19` loads it lazily; `kit.test.tsx:652` keeps it out of the console's first CSS.

## 5. Console

### 5.1 Shell and nav

- Learn nav: `console/learn-nav.ts:42-91`, 8 groups; a group is a sidebar item, its tabs the pages. `App.tsx:503-508` builds the items; icons
  `:1156`; page notes `:1267`. The page is lazy (`App.tsx:77`), its tabs mostly lazy again (`Practice.tsx:24-40`).
- **Adding a tab:** `PracticeTab` union (`learn-nav.ts:12`), `LEARN_GROUPS`, `tabAllowed` (`:122`), `ALL` (`Practice.tsx:82`), a `lazy` import, a render block with
  `<Suspense>`, a budget line, and the exact lists in `App.test.tsx:1089,1105-1109,1120`, `Practice.test.tsx` and `e2e/tests/practice.spec.ts:229-236`.
- A tab that depends on a setting uses `tabShown` (`learn-nav.ts:106`; `Practice.tsx:113-118`).

**Which group.** ADMIN-PANEL §2 has no Engagement group. Fit the pages into existing groups, so that each role's group matches §1's table:

| Page | Group | Who |
|---|---|---|
| Rewards: milestones, items, orders | Commerce, beside Coin store | Owner; Finance for orders |
| Badges; Leaderboard rules | Community | Owner |
| Discussion queue | Community (exists) | Moderator |
| Streak rules, leaderboard switch | Site settings → Learn settings (the card at `LearnSettings.tsx:197`) | Owner |
| "New feature" | Site settings → Announcements | Author, Owner, as today |
| Fix a streak, give or take a badge | Learners | Owner |

One new "Engagement" group is the alternative; it needs an ADMIN-PANEL.md edit and splits Finance's and Moderator's pages from their groups.

### 5.2 How pages are built (copy these)

| Pattern | Model |
|---|---|
| Versioned list + form, 409 `stale` reload, plain-words problems | `LearnAnnouncements.tsx:80,157,258`; table buttons `:215-230` |
| One draft, one Save, "Undo changes" | `LearnSettings.tsx:81-133,298-330`; lists in it `LearnPromos.tsx:107` |
| **Drag to reorder** | `Catalog.tsx`: native HTML5 drag, grip `:363-376`, drop `:351-359`, Alt+arrows `:342-346`, up/down buttons `:405-413`, optimistic save with undo and a spoken result `:154-175` |
| Up/down only | `LearnSettings.tsx:121,180-189`; `LearnPromos.tsx:79` |
| Phone: list and editor one at a time | `Catalog.tsx:136-151,222-240` |
| Hide or show with a reason (10+ characters) | `PeerSolutions.tsx:21` and its dialog |
| Orders queue | `CommunityAdmin.tsx:533` (`CoinStore`), orders `:664` |
| Client calls outside the entry chunk | `console/learn-admin-api.ts` (class over `ConsoleClient.request`); new calls go here, **not** `api.ts` |
| Audit words | `console/components/actions.ts:150-161,218-219`; every new action needs one |

No drag library is installed and none is needed. The drag code is inside `Catalog.tsx`, not shared: extract a small `Reorder` for milestones and
badges, or use up/down buttons (enough for short lists).

Gaps in today's pages that TP2 runs into:
- The coin store can add an item and switch it on or off, but **not edit or reorder it**, though the API can change one (`prep-community-routes.ts:873`).
- **There is no page for one learner** (`Practice.tsx:970-1015` is a table of names, no search or paging), so "fix a streak / give a badge" has no home:
  build a drawer from the row.
- Switching tabs drops an unsaved draft without asking (`Practice.tsx:130`); only the exam editor asks (`App.tsx:525`).
- No community flags, bans or reasons on hiding a comment (`PUT /practice-admin/comments/:id` takes only `hidden`), though ADMIN-PANEL §3.12 and the
  mock (`mock/admin/a-people.tsx:445`) have them.

### 5.3 Roles, publish permission, two-step sign-in

- Permissions `api/staff-auth.ts:72-109`; role grants `:140-172`; person-only `:180`; two-step `:208`; until the address is confirmed `:279`. The one
  decision is `refusalOf` `:260` (role, then address, then second factor); routes call `staff(request, reply, permission)` (`server.ts:602`).
- "Two-step" means **this session** used a code (`:53`, `:266`): having it on is not enough; the console then says "sign in again".
- ADMIN-PANEL §1 says two-step is required for all staff. **It is not:** only owners can be required, if the organisation turns that on
  (`staff-security.ts:111`).
- Console side: `contentStep(permission)` (`App.tsx:284`) works for any permission; `Gate` and `TwoStepBanner` (`content-kit.tsx:36,83`) draw it. Their
  words, and the API's (`staff-auth.ts:245-247`), say "to publish" and need wider words for rewards.

| Step today | Permission | Two-step |
|---|---|---|
| Learn settings; coin store items and orders | `org:manage` (owner) | no |
| Announcements; hide or reply to a comment | `exam:write` (owner, author, recruiter) | no |
| Read comments, store items, settings | `exam:read` | no |
| Catalog publish and live edits | `content:publish` | yes |
| Peer-solution moderation | `content:review` | yes |

**Proposed:** two permissions, both person-only and two-step: `community:moderate` (Moderator, Owner) and `rewards:fulfil` (Finance, Owner). Turning the
public leaderboard on, giving or taking a badge and fixing a streak stay the owner's, with a reason and an audit line; whether they need two-step is a
decision (§9).

**A new role must be added in:** `staff_users_role_check` (`0076_content_roles.sql:44-47`, so 0101 must drop and recreate it), `store/src/identity-store.ts:29`,
`api/schemas.ts:707`, `GRANTS`, `console/api.ts:70-73` (and out of `ApiKeyRole`), `console/components/Admin.tsx:20-45` (help, name, key roles), the `StaffSheet.tsx`
CSV help, and `App.tsx:507` + `tabAllowed` (headline 5). `api_keys_role_check` stays as it is. Hire edits the same constraint (0071): whichever lands later must
keep the other's roles.

## 6. Bundle budgets (`bundle-budget.json`, gzipped KB)

| Chunk | Cap | Note |
|---|---|---|
| web `LearnApp-*.js` / `.css` | 11.5 / 9.5 | current size not measured; assume little room, add only a lazy import and a `LAZY` line |
| web `data-*.js` | 18 | hooks, `text.ts`, `screens.ts`, `launch.ts` (`vite.config.ts:50`); put TP2 words in their own screens |
| web `core-*.js` | 8 | 7.7 at TP1's seam (tracker line 333); keep milestone and badge logic out of core's browser barrel |
| web `LearnWorkspace-*.js` / `LearnToday-*.js` / `Aaj-*.js` | 15 / 8 / 7 | 14.4 for the workspace at TP1 L4b: Discussion must be lazy |
| console `index-*.js` / `.css` | 190 / 20 | 183.8 after `6bfb4b40` (the tracker's 189.4 is older) |
| console `Practice-*.js` | 18.5 | 18.1 at TP1: **a new tab nearly fills it**; moving `CoinStore` and `Discussion` to a lazy chunk makes room |

A built file with no budget line fails CI, and so does a line that matches no file (`scripts/bundle-budget.mjs:36-60`). New lines to expect: `LearnAchievements`,
`LearnLeaderboard`, `streak-pop`, `LearnFeature`, `Discussion` (web); `Badges`, `Rewards`, `Leaderboard`, `Moderation` (console). `learn/chunks.test.ts:94`
fails if a Learn module splits the web entry.

## 7. Tests and pictures

- **Unit:** `learn/fake-api.tsx:182-245` answers known routes and 404s the rest: add every new route, or shell-level reads log errors in every Learn test.
  Order pins: `launch.test.ts:130`, `core/learn-config.test.ts`.
- **e2e:** `learn-launch.spec.ts:65,70,75` pins launch mode's screens exactly (defaults must stay three). `practice.spec.ts:229` runs axe over console tabs.
  `catalog-admin.spec.ts` is the model for an admin-to-learner test, with two-step through `support.ts` (`turnOnTwoStep`, `consoleSignIn`).
- **Visual** (`e2e/visual/learn.visual.ts`, `screens.visual.ts`; 242 images, 100 of Learn): most Learn shots open with `learn_full=1` (`:111`), so **a new side-bar
  item can change up to 31 desktop shots plus `learn-sheet-390-*`**. The flame is in the same shots: keep its box unchanged. Launch shots change only if a card or
  the flame becomes visible by default.
- Add: Achievements tabs at 1440 and 390 in both themes, the popover, the modal, and the console pages (none of Community, Commerce or Site settings has a shot).
  Streak and week values depend on the date: use `setFixedTime` and the `onFixedDay` trick (`learn.visual.ts:81-101`).
- Images are drawn by the `visual-update` label or workflow, then looked at and committed (`.github/workflows/visual-update.yml`); lanes do not redraw them.

## 8. What the mock and TUF-STUDY-DEC show

| Item | Mock (ours, follow) | TUF-STUDY-DEC (pattern only) | For TP2 |
|---|---|---|---|
| Flame | `mock/ui/shell.tsx:358`: chip, flame, count, links to `potd`; a coins chip beside it. No popover | §1 line 22: icon and count | Popover is ours; needs a mock or doc line |
| Streak | `today.tsx:261-267`, `compete.tsx:92-105` (current, best, "1 freeze left"), calendar with a snowflake; `Moment` "Day off. Your streak is safe." `today.tsx:123-131` | §2, §13 | Keep "day off" / "freeze" |
| Modal | none | §2 lines 28-40: blurred page behind, "NEW FEATURE", 3-step pager, one button | Our own label, no blur |
| Achievements | none | §13 lines 181-194: Leaderboard / Badges / Rewards | Three tabs is a pattern; the layout is ours |
| Leaderboard | contest scoreboards only | podium, ranks, own row always shown, entry rule in words, 10 a page | Take: own row, the rule in words. Not: the 3D podium |
| Badges | none for learning streaks | four groups, each with a count and "yet to start" | Four groups with our own names and drawings |
| Rewards | coins "Spend in the store" `compete.tsx:112` | winding path, 7 to 1000 days, clothing at 180 and 365, fraud note on top | **None of that ladder or goods**; keep a plain fraud line |
| Notifications | drawer `shell.tsx:500-575`, settings `mine.tsx:625` | none | Out of TP2 |
| Admin | `a-people.tsx:445` flags, bans, reasons; no badge, reward or streak admin | none | Moderation follows it; the rest needs a spec |

Colours: streak and coins are `--coin` (DESIGN-SYSTEM:84). `learn/potd` uses Snowflake for a day off.

## 9. Gaps, risks, decisions

**Risks, most serious first**

1. Three open boards with account names (headline 1). Gate all of them by the new switch and opt-in, or empty them, and update the old app's pages and their tests.
   `rating` also returns the signed-in learner's own standing, so filter its `board` only.
2. Turning the leaderboard on is one `select` in a page the owner saves often, with no second step. Give it a confirm that names the under-18 review.
3. Opt-in must be stored server-side (0102), default off, revocable, removed in `eraseLearner` (`store/src/practice-store.ts:744`; there is one line per table, so
   **each new table needs its own**), and must not be inferred from a public profile.
4. Speed lanes are changing the same web files (`data.tsx`, `LearnToday.tsx`, `LearnApp.tsx`, tracker row 144). Cut TP2's seam after they merge, and add no
   shell-level request beyond §3.2's.
5. New roles are invisible in the console without the nav change (headline 5), and unit tests that stub `can` will not show it. Test with a real Moderator and Finance sign-in.
6. Orders carry postal addresses: `rewards:fulfil` must not also open learner lists, and address display should be audited.
7. Migrations: the runner applies by name whatever is not yet applied (`store/src/migrate.ts:32-49`), so 0101 and 0102 run after 0106 and 0107 on staging but before them on a
   fresh database. They must not depend on either.
8. `Practice-*.js` and `LearnWorkspace-*.js` are close to their caps (§6).
9. TUF words: "shield" fails the test, but "hoodie", "Introducing Badges" and "NEW FEATURE" do not; reviewers must catch copy.

**Missing altogether:** achievements page, popover, modal, badge art, leaderboard switch, streak week and next-milestone API, one-learner admin view, edit and reorder for
store items, flags and bans, reason on hiding a comment, Finance and Moderator roles, in-app notifications.

**Decisions for the coordinator**

| # | Question | Suggested default |
|---|---|---|
| 1 | Console: existing groups, or a new Engagement group? | Existing groups (§5.1) |
| 2 | Modal: extend 0098's table in 0101, or a new table? | Extend |
| 3 | Show the flame in launch mode when `potd` and `plan` are off? | Yes, with the light endpoint and an admin switch |
| 4 | Do authors keep hiding and answering comments once Moderator exists? If moderation needs two-step, authors without it lose the button | Keep authors; two-step for the Moderator permission only |
| 5 | Two-step for the leaderboard switch, badge grants, streak fixes and reward orders? | Yes for all; a new permission, since `org:manage` itself must not change |
| 6 | Name of the screen ("Achievements" is a plain word, also used by TUF) | Keep "Achievements"; tabs Badges, Rewards, Leaderboard |
| 7 | Badge earned as a seventh "Moment"? | No: the notice line |

**Seam work before lanes** (one agent): core config keys; the screen id with its route branch and `safeNext`; `learn-nav.ts` + `Practice.tsx` stubs; roles and permissions
end to end; the light streak route; `feature` on the announcement route; fakes; budget lines; empty marker blocks in the hub files (TP1-PLAN §0.8).
