# TP2–TP8 seam: whose file is whose

Eight lanes work at once from `claude/tp-seam`. Everything below exists, is wired and is off. A lane fills in its own files and edits a shared file only
on its own marked lines. Paths are under `packages/`. `learn/` = `web/src/learn/`, `cc/` = `console/src/components/`.

## 1. Each lane's own files

Common shape, per lane: core `learn-<core>.ts` (types and pure rules; the web gets **types only**), store `learn-<x>-store.ts` with its `LEARN_<X>_DATA`, api
`learn-<x>.ts` (service) and `learn-<x>-routes.ts`, web `api-<w>.ts`, `fixtures-<w>.ts`, `learn-<w>.css`, console `learn-<c>-api.ts` and `cc/learn-<c>.css`.

| Lane, migration | core | store + api | web `<w>` | Web pages and parts (`learn/`) | Console `<c>`: pages (`cc/`) |
|---|---|---|---|---|---|
| **A** 0101 | badges | badges | badges | `LearnAchievements` (page, Badges, Rewards), `top-streak`, `milestone-card`, `whats-new` | badges: `BadgesAdmin`, `RewardsAdmin`, `WhatsNewAdmin` |
| **B** 0102 | social | social | social | `LearnLeaderboard`, `discussion` | social: `LeaderboardAdmin`, `Moderation` |
| **C** 0103 | planner | planner | planner | `LearnPlanner` and the existing `LearnPlan`, `planner-card`, `task-bar` | planner: `PlannerAdmin` |
| **D** 0110 | space | space | space | `LearnProfile`, `LearnCompanies`, `LearnExperiences`, `LearnPosts`, the existing `LearnMine` (notes, lists), `experiences-card` | space: `SpaceAdmin` |
| **E** 0104, 0105 | account | account, help | account (CSS `learn-help.css`) | `LearnMyAccount`, `LearnReports`, `LearnHelp`, `outage-card`, `report-problem` | support: `SupportQueue`, `HelpAdmin` |
| **F** 0111 | contests | contests | contests | `LearnContests`, `web/src/contest/*` | contests: `ContestRating`, `cc/Contest*` |
| **G** 0108 | practice-tools | aptitude, ide | tools | the existing `LearnAptitude`, `LearnCoreCs`, `LearnIde`, `LearnSavedCode`, `module-quiz` | tools: `AptitudeAdmin` |
| **H** 0109 | public | public | public | `LearnBlog`, `LearnPricing`, `LearnReferral`, `LearnHallOfFame`, the site root (`web/src/main.tsx`, server-side HTML) | public: `PublicPagesAdmin`, `ReferralAdmin`, `HallOfFameAdmin` |

`learn/LearnAccount.tsx` and `learn-account.css` are the sign-in pages, not lane E's area. More files of your own: name them after your lane's files.

## 2. Screens, features, addresses

- **Screens** (core `LEARN_SCREEN_IDS`): new `core-cs`, `blog`, `achievements`, `ide`, `hall-of-fame`, `pricing`, `referral`, `help`, `saved-code`, `reports`, `posts`, `account`.
  All off; staff switch, order and rename-in-code as before. New groups: Extras and My space (both fold; `screens.ts`).
- **Features** (core `LEARN_FEATURE_IDS`, `config.features`): what is not a screen. A `streakPanel` `rewards` `whatsNew`; B `leaderboard` `discussion`; C `planWizard` `taskBar`; D `publicProfile`
  `smartLists`; E `reportProblem` `outageCard` `loginHistory`; F `contestRating` `contestVirtual` `contestOneList`; G `moduleQuizzes`; H `landing`. All off. Another one: a line in your block there and
  in `cc/LearnFeatures.tsx`. Lists, texts and numbers staff edit row by row go in your own table, not in the config.
- **Off means refused.** In the API: `laneGuards(deps).feature(orgId, id, reply)` or `.screen(…)` (403 `off`). In the web: `useSettings()` (data.tsx) and `screenOn()`. `?learn_full=1` shows every screen on
  any device, with features off.
- **Addresses** below a screen, one or two parts (`LANE_ROUTE`, screens.ts): the page gets them as `sub` (`lane-pages.tsx`). While the screen is off such an address opens Learn's "not here" page.
  `contests/<slug>` is among them since 1 Jan 2027: a practice contest's own page (`LearnRound.tsx`), once the older site's.

## 3. Slots: shared pages you never edit

| Place | Slot | Drawn |
|---|---|---|
| Above every page | `ShellSlot` | E `OutageCard`, A `WhatsNew` |
| Home, main / side (both homes) | `HomeMainSlot` / `HomeSideSlot` | D `ExperiencesCard` / C `PlannerCard`, A `MilestoneCard` |
| Problem: above the panes / a tab / the foot | `WorkTopSlot` / `useProblemTabs` / `WorkToolsSlot` | C `TaskBar` / B `Discussion` / E `ReportProblem` (in place of the mail link) |
| Lesson: top / tools / end | `WorkTopSlot` / `WorkToolsSlot` / `LessonEndSlot` | C `TaskBar` / E `ReportProblem` / G `ModuleQuiz`, B `Discussion` |
| Top bar | `TopStreak` (before ⋯) | A |
| Achievements tabs | `TABS` in `LearnAchievements.tsx` | A; B in its block |
| ⋯ menu, account card | LearnApp | done: Account and Help show while their screens are on |

The slots are in `learn/lane-slots.tsx`. Fill your component; to move it or add a prop, change your own line there. A part that is off costs no request.

**Server.** `LaneService.onStep(step)`: told after every solve (first or repeated, day's problem or not) and first finished lesson; count only `question === "code"` as a problem. It must be safe to run
twice; an error is logged and never fails the learner. `LaneService.sweep()`: hourly, for retention and repair. Both are optional methods of your service class. `LaneBase` has the sql,
practice, prep, plus, community, contests, identity, settings, secret, now and the audit log (`base.service.recordAudit`).

**A learner's data.** Fill `erase` and `read` in your store's `LEARN_<X>_DATA` (store `learner-data.ts`): account deletion and the download then include it. Nobody edits `eraseLearner`. There is no download
route for a practice learner today: **lane E builds it** on `readLearnerData`, with the older tables beside it.

**Roles** (api `staff-auth.ts`, done): `finance` → `rewards:fulfil` (A), `moderator` → `community:moderate` (B; D for experiences), `support` → `support:manage` (E). Persons only, two-step sign-in, the
owner has all three. In the console they arrive as `can.desk`. The database still refuses the three names, and lanes A, B and E each need them in their own tests, so **0101, 0102 and 0104 each contain
exactly this** (running it three times is harmless; Hire's later migration must keep the names):

```sql
ALTER TABLE staff_users DROP CONSTRAINT IF EXISTS staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer', 'finance', 'moderator', 'support'));
```

**Console tabs** (`learn-nav.ts` `LANE_TABS`): each is placed and has its permission. When the page works, set your tab's `built: true`; the tab then appears, and you update the exact tab lists in
`App.test.tsx`, `Practice.test.tsx` and `e2e/tests/practice.spec.ts`.

## 4. Rules for shared files

1. Only on lines marked with your letter: core `learn-config.ts`; web `lane-pages.tsx`, `lane-slots.tsx`, `LearnAchievements.tsx`; console `learn-nav.ts`, `cc/lane-tabs.tsx`, `cc/LearnFeatures.tsx`, `cc/actions.ts` (every
   new audit action gets words there); `bundle-budget.json` (your own chunks' lines).
2. The coordinator's, ask first: `learn-lanes.ts`, `learn-lane-base.ts`, `learner-data.ts`, `server.ts`, `assemble.ts`, `harness.ts`, `openapi.ts`, `staff-auth.ts`, `schemas.ts`; web `LearnApp.tsx`, `data.tsx`, `screens.ts`, `launch.ts`,
   `fake-api.tsx`, both `vite.config.ts`; console `App.tsx`, `Practice.tsx`, `api.ts`. A fix to a shared page (LearnWorkspace, LearnLesson, LearnToday, Aaj) is a few lines and goes in your notes.
3. Web calls: `new BadgesApi(client).client.request("/…")`, not `practice/client.ts`. Console calls: your `learn-<c>-api.ts`, not `api.ts`. Fake answers: your `fixtures-<w>.ts`. In tests,
   `renderLearn(undefined, { features: ["discussion"] })` turns features on.
4. Route schemas (zod) stay in your routes file. `docs/openapi.json` conflicts are never merged by hand: take either side and run `npm run openapi`.
5. Migrations: your number only. On staging 0106 and 0107 may have run before yours, so use nothing from them, and add no foreign key to another lane's table.
6. CSS classes start with `.l<letter>-`; tokens only; admin styles in your console CSS. Icons: one that another page already imports from lucide-react is drawn with `icon()` (icons.tsx), or it becomes a chunk of its own.
7. A chunk is named after the file; a CSS file imported by one page only takes that page's name (`AptitudeAdmin-*.css`), by two or more its own (`learn-tools-*.css`): fix your budget line when that changes.
8. Two-step sign-in, `built`, screens and features decide who sees what; never test a switch by leaving it on by default.
