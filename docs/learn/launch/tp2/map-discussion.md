# TP2 map: Discussion and comments (item 42; Moderator role; ties to 40, 43, 47, 48, 68)

Read-only map, 23 Dec 2026. Every `file:line` is against `claude/learn-v2` at `a9013656`. Paths are under `packages/` unless they start with `docs/`. Claims were read in code, not taken from the tracker; no test was run. What I could not prove by reading is marked "not run".

## 0. Read first

1. **There is a real discussion backend, but an early one: flat comments on problems only** (`practice_comments`, 0013). No replies, votes, reports, spoiler flag, edit, delete, paging, lessons, reasons for hiding, or mute.
2. **It is not a `prep-community` feature.** The routes are in `api/src/practice-routes.ts` and the logic in `api/src/practice.ts`. `prep-community*` holds interview experiences, whose flag/hold queue is the pattern to copy.
3. **Learn v2 has no discussion UI at all.** The only learner UI is the old site (`web/src/practice/PracticeApp.tsx:1047`), still reachable at `?learn_v2=0`.
4. **Four things are wrong today and TP2 must fix them, not only build on them** (details §9): comments stay readable and writable while a contest with the problem runs; a learner's real name is shown to signed-out visitors without opt-in; the name survives account deletion; hiding is on the exam permission, so a recruiter or an API key can hide comments and a content reviewer cannot see them.
5. **No migration number is assigned to discussion.** TUF-PARITY-PLAN §4 gives 0101 to streak/badge/reward rules and 0102 to leaderboards. Item 42 needs DDL. Recommendation in §8.1. The runner applies any unrecorded file by name (`store/src/migrate.ts:31-46`), so 0101/0102 landing after 0106/0107 is fine.

## 1. What exists

### 1.1 Table

| Thing | Where | Note |
|---|---|---|
| `practice_comments` (org, id, problem_id NOT NULL, learner_id or staff_user_id, author_name, body 1-4000, created_at, hidden_at) | `store/migrations/0013_practice.sql:137-152` | `author_name` is a copy "as the author was named when they wrote it" (`:143`). Exactly one author kind (`:151`) |
| Index `(org_id, problem_id, created_at)` | `0013:154` | nothing for "newest across the site" (the staff list) |
| RLS: tenant restrictive; staff all; learner reads `hidden_at IS NULL`; learner inserts only as self, never hidden | `0013:172-174`, `:185-187`, `:194-195`, `:204-207` | the learner read policy also covers signed-out visitors |
| Grants: SELECT, INSERT, UPDATE; **no DELETE** | `0013:209` | learners have no UPDATE policy, so edit/delete must be a server write in the staff scope or a new policy |
| No later migration touches it | grep over `store/migrations` | 0045 "Community v2" is experiences, stories, logos |

Store: `comments()` `store/src/practice-store.ts:1350`, `addComment()` `:1372`, `setCommentHidden()` `:1396`; type `Comment` `:316-328`.

### 1.2 API

| Route | Where | Behaviour |
|---|---|---|
| `GET /practice/:site/problems/:problem/comments` | `api/src/practice-routes.ts:532-539` → `practice.ts:1436-1450` | **Open (no sign-in).** Published problems only (`#find` with no contest, `practice.ts:699-723`). Oldest first, no paging. Fields: id, authorName, title, username, fromStaff, body, createdAt (`practice-routes.ts:171-172`). No "mine" flag |
| `POST` same path `{body}` | `practice-routes.ts:541-560` → `practice.ts:1452-1460` | Signed in; `assertMayContribute` (`:557`); trimmed 1-4000 chars; rate limit; `authorName: learner.name` |
| `GET /practice-admin/comments` | `practice-routes.ts:801-809` → `practice.ts:1685` | `exam:read`; newest 500 across all problems, hidden included; no filter or page |
| `POST /practice-admin/comments {problemSlug, body}` | `practice-routes.ts:811-829` → `practice.ts:1691` | `exam:write`, people only (`:825`); staff member's own name is shown to learners; not audited, not rate limited |
| `PUT /practice-admin/comments/:id {hidden}` | `practice-routes.ts:831-850` → `practice.ts:1699` | `exam:write`, **no person check**; audited `practice.comment_hidden/_shown` (`:847`) without a reason |

Error codes and statuses are mapped in `api/src/server.ts:684-700` (`too_many_runs` 429, `in_live_contest` 403, `email_not_verified` 403). In `docs/openapi.json` at `:25952`, `:33751`, `:34254`.

### 1.3 Limits, verification, privacy

- **Rate limit:** `#comments` bucket per learner id, burst 5, then one per 20 s (`practice.ts:522`, `#limit` `:1073`). That still allows about 180 comments an hour. Held in memory per API instance (`rate-limit.ts` header). No daily cap, no duplicate check, no link limit. The message "Slow down a little" is reused for runs and submits.
- **Verified email:** `assertMayContribute` (`practice-identity.ts:110-116`) refuses only when the site has `require_verified`, whose default is **false** (`0015_practice_identity.sql:16`).
- **Name and username:** `PrepCommunity.people` (`prep-community.ts:631-639`) gives the username only when the learner made the profile public (`publicUsernames`, `prep-community-store.ts:316-325`), but `authorName` is always sent beside it. The contest rating title is sent for every rated learner, public or not. Each call reads up to 20,000 rating rows (`prep-community-store.ts:760`) to title a handful of people.
- **Opt-in that exists:** `prep_profiles.public` DEFAULT false plus a unique username (`0044_profiles.sql:5-14`); `GET/PUT /practice/:site/profile` (`prep-community-routes.ts:524,534`). Learn v2 has no profile screen yet, so a v2 learner cannot opt in without the old site.
- **Account deletion:** `eraseLearner` (`practice-store.ts:744-772`) anonymises experiences (`:770`) and deletes reactions (`:762`), but **never touches `practice_comments`**; `prep_erase_study` (`0054_prep_next.sql:14-36`) does not either. The old name and body stay public.
- **Age:** `learners` has no date of birth (`0013:35-45`); only a contest registration records it (`0092`). Discussion cannot treat under-18s differently today.

### 1.4 Reactions and peer solutions (0100): what discussion can reuse

- `learn_reactions` (`0100_problem_extras.sql:34-61`): PK (org, learner, kind, ref_id), `value` -1 or 1, `kind CHECK IN ('problem','lesson')`, learner-own RLS. Store `learn-reaction-store.ts:28-63`; routes `PUT …/reaction` for problem and lesson (`learn-engage-routes.ts`, the `for` loop after predict). Counts go through `socialProof` (`core/src/learn-config.ts:508`, default floor 50) and dislikes are never shown (`practice.ts` `#reactionsOf`). `likes()` counts **one** ref per query: a thread needs a grouped read.
- Peer solutions: `store/src/peer-solution-store.ts`; `practice.ts:905` (list), `:964` (hide), `:976` (names); routes in `learn-engage-routes.ts`; `peerOn` switch `:75`. **This is the closest template for TP2**: site switch default off (`PEER_SOLUTION_STATES`, `learn-config.ts:125`; default `:199`), 403 `off`, contest and editorial lock, keyset paging (`before`/`next`), learner can take down their own, staff hide with a reason of 10-300 characters, audited, 2-step permission `content:review`.
- Its weak points, not to copy: `#peerViews` falls back to the real name when the profile is private (`practice.ts:976-990`); there is no `mine` flag, so the web keeps its own share id in localStorage (`web/src/learn/solutions.tsx`, `useSharedId`); staff can only look one problem at a time.

### 1.5 Reports: the pattern to copy

`prep_experience_flags` (`0045_community_v2.sql:13-24`): one flag per learner, reasons fake/offensive/wrong_company/other, note up to 500, `resolved_at`. `FLAGS_TO_HOLD = 3` (`prep-community-store.ts:49`); `flagExperience` locks the row, refuses the author's own, holds at three open flags; `flagQueue` sorts most-flagged first; `resolveFlags` keeps or removes (`:447-505`). Routes `prep-community-routes.ts:387` (learner), `:674`, `:698` (staff). Console queue `CommunityAdmin.tsx:354-385`.

There is **no report path for comments, peer solutions, problems or lessons**. "Report a mistake" on a problem and a lesson is only a `mailto:` (`problem-extras.tsx:416-433`, `LearnLesson.tsx:466-470`, `:557`); in-product bug reports are TP5 (0105). Keep the two apart: *report a post* (moderator) versus *report a mistake* (content team).

### 1.6 Not the same thing: doubts, follow-ups, AI chat

- "Common doubts", interview follow-ups and facts (item 47) are **authored content** in `practice_problems.extras`, drawn by `ExtrasSections` (`problem-extras.tsx:228`, heading `:42`). Learners do not write them. No link exists between a good thread and a doubt.
- "My doubts" in Sahayak is a private AI chat history (`prep_tutor`), deleted on erase (`practice-store.ts:756`).

## 2. Console today

| Piece | Where | State |
|---|---|---|
| Community group → Discussion tab | `console/src/learn-nav.ts:70-77` | exists |
| `Discussion` component | `console/src/components/Practice.tsx:1021-1102` | Flat list. Hide/Show again and Reply. Body shown as raw text (`comment-body`), good. **No error state** on the list or on Hide (a failed read shows "comments appear here"), no search, filter, paging, link to the problem, reason, author history, votes or reports. Not a lazy chunk |
| Write gate | `Practice.tsx:224` `canWrite={can.write}`; `App.tsx` `write: can("exam:write")` | exam permission |
| Tab visibility | `learn-nav.ts:122-127`: falls to `can.read` = `exam:read`; group entry needs `content:read` (`App.tsx:503-508`, filter `:548`) | both needed, so only owner, author and reviewer see it |
| Peer solutions moderation | `PeerSolutions.tsx` (lazy; Gate, reason dialog, error, offline states, axe tests) | **the UI to model on** |
| Audit words | `components/actions.ts:162`, `:183` | present for both |
| Switches | `LearnSettings.tsx:270-275` peer solutions select | nothing for discussion |

## 3. Roles

### 3.1 What ADMIN-PANEL §1 wants (`docs/learn/ADMIN-PANEL.md:13-26`)

Community: Super admin ✓, **Moderator ✓**, Support view, everyone else nothing. Support tickets and reports: Moderator ✓. Learners: Moderator view. Rules below the table (`:30-32`): 2-step for all staff, every write audited with who/what/before/after. §3.12 (`:137-140`): discussions flagged first, spoiler rule, mute/ban with a reason, take down a post (audited). Mock matrix agrees: `docs/learn/mock-v3/app/src/lib/state.tsx:81-83`.

### 3.2 What the code has

`StaffRole` has nine values, no moderator, support or finance (`store/src/identity-store.ts:19-29`). No `community:*` permission exists (`api/src/staff-auth.ts:72-109`).

| Role | Sees Discussion tab | Can hide/reply through the API |
|---|---|---|
| owner | yes | yes |
| author | yes | yes (has `exam:write`) |
| reviewer | yes, read only | no |
| **recruiter** | no (no `content:read`) | **yes** (`staff-auth.ts:162` has `exam:write`) |
| invigilator, viewer | no | read only |
| **content_editor, content_reviewer** | **no** (no `exam:read`) | no |
| API key (author, recruiter) | n/a | can hide, cannot reply |

### 3.3 Adding Moderator: every place to touch

1. DB: `staff_users_role_check` (last set in `0076_content_roles.sql:44-47`). `ALTER … DROP/ADD CONSTRAINT`. Do Moderator **and** Finance (rewards lane) in one statement. Keep `api_keys_role_check` unchanged: moderation is a person's decision.
2. `store/src/identity-store.ts:19-31`: `StaffRole`, and exclude both from `ApiKeyRole`.
3. `api/src/staff-auth.ts`: `Permission` (`:72`), `EVERYTHING` (`:114`), `GRANTS` (`:140`), `PERSON_ONLY` (`:180`), `NEEDS_TWO_FACTOR` (`:208`).
4. `api/src/schemas.ts:707` `staffRole` (`apiKeyRole` stays), then `npm run openapi`.
5. Console: `api.ts:62-73`, `Admin.tsx:18-44` (`ROLE_HELP`, `ROLE_WORDS`, `KEY_ROLES`), `App.tsx:280` `learnCan`, `:483` `learnSeen`, `:507` (the group entry's hard-coded `content:read`), the `can` object given to `PracticePanel`, `learn-nav.ts` `PracticeTabCan`/`tabAllowed`.
6. Tests to extend: `api/src/content-roles.test.ts`, `practice.test.ts:560-585`, console `Practice.test.tsx`, `App.test.tsx`.

**Proposed permissions:** `community:read` (moderator, owner; support when it arrives) and `community:moderate` (moderator, owner; person only; 2-step, as peer solutions already ask through `content:review`). Move the three comment routes **and** the experience/flag queue and stories to them; let `content:review` **or** `community:moderate` moderate peer solutions. A moderator needs problem and lesson titles but must not get `content:read`, which shows answer keys and solutions: send titles with the queue rows. Decide whether `author` keeps moderation (recommend no: it was an accident of `exam:write`; announce it, since an author loses a button).

## 4. How the learner pages would hold it

### 4.1 Problem workspace (`web/src/learn/LearnWorkspace.tsx`)

- Tabs: `Side` type `:209`; list built in `ProblemPane` `:552-558`; Solutions is the conditional precedent (`:551-555`), with a fallback to the statement if switched off while open (`:560-562`); arrow keys `:564-570`; body switch `:596-610`; state lives in `Workspace` `:401`.
- Add `["discussion", LW.tabDiscussion, <MessagesSquare/>]` after Solutions, before Submissions. The body switch's last branch is the note, so add an explicit branch.
- **Width:** this makes six tabs with Solutions on. The Problem pane is 0.31 wide with a 300 px minimum (DESIGN-SYSTEM §7). The strip already scrolls sideways (`learn-workspace.css:49-55`) but nothing hints that more is there, and the active tab is not scrolled into view. Fix with scroll-into-view plus an edge hint; check at 300, 320 and 390 px.
- **Bundle:** `LearnWorkspace-*.js` is capped at 15 KB gz, `LearnLesson-*.js` at 11.5 (`bundle-budget.json:26,34`). Build one lazy `discussion.tsx` chunk with its own CSS and its own budget line, used by both pages, loaded when the tab opens. Do not fetch comments with the problem.
- **Deep link:** `side` is component state, so there is no address for a tab or a comment. "Someone replied" links, the console's "open in Learn" and My posts (item 68, TP4) need one, for example `problems/<slug>?tab=discussion&post=<id>`.
- The statement foot (`StatementFoot`, `problem-extras.tsx:416`) already holds like/dislike and Report a mistake; add nothing there. SQL uses the same workspace, so it gets the tab for free. "Problems" are code only (owner): MCQs are practice_problems rows too, so refuse quiz questions on the server (`question.kind !== "code"`), as `listSolution` does.

### 4.2 Lesson page (`web/src/learn/LearnLesson.tsx`)

- Layout: tree left, paper centre (video, body, quick check, `.ll-tools` `:623`, `.ll-foot` `:640`), then `LessonNote` `:666`; right rail `:668` with "On this page", interview angle, practise card. **There are no tabs in the rail**; TP1-PLAN `:422` left the "Discussion slot" to TP2.
- Fit: a full-width "Discussion" section **below the note** in the centre column. The reference study shows both a right-hand tab and comments under a long page (`docs/learn/TUF-STUDY-DEC.md:77`, `:80`). The rail is 320 px, too narrow for code, and folds away on a phone. One place on every size also keeps one DOM order.
- Load it when scrolled near or on "Show discussion". It must stay **outside** the `paper` element: reading progress (`ReadProgress`) and the "On this page" headings (`useSections`) both measure the paper, so comments inside would change "N% read".
- `lesson.locked` (Plus): show nothing and have the API refuse, or a comment can quote paid text. The lock is `PrepService.lesson` (`api/src/prep.ts:431-461`).
- Backend gap: `practice_comments.problem_id` is NOT NULL, so lessons cannot have comments today.

### 4.3 Elsewhere

- **Editorial page** (`LearnEditorial.tsx`): no tabs. Give it one link, "Discuss this problem", to the workspace tab.
- **Community screen** (`screens.ts:96`, id in `learn-config.ts:58`): default off, and only a generic placeholder ("opens soon") draws if staff switch it on (`LearnApp.tsx:911-929`). The mock's site-wide questions and study groups are not in row 42. Keep it off and say so in Learn settings.
- **Badges/coins:** do not pay for posting in TP2; it buys spam. If a badge counts comments, count only posts that are visible, not reported, and liked by others.

## 5. Contest-live locks

| Rule | Code | Covers comments? |
|---|---|---|
| Practice contest running and opened from it | `#running`, `practice.ts:1038` | no |
| Any running practice contest that includes the problem | `#inRunningContest` `:1032`, joined as `closed` in `#opened` `:801` | **no**: `comments`/`comment` call `#find`, not `#opened` |
| Live proctored contest whose source is this problem | `liveContestProblems` `:639`, set in `contest-wiring.ts:274` (kept 5 s), query `contest-store.ts:1448-1458` | **no**; only Run and Submit use it (`practice.ts:1149`, `:1215`) |
| Problem unpublished, only in a contest | `#find` gives 404 | yes |

- So during a contest anyone, even signed out, can read and post answers on a published problem in it. Unrated proctored contests and all practice contests may use published problems.
- **`closed` itself misses proctored contests:** hints, similar problems, the editorial and peer solutions stay open on a problem in a live proctored contest. Outside row 42, but the same helper fixes both. Suggest one `#contestLocked(site, problem)` = practice contest running **or** in `liveContestProblems`, used by `#opened`, comments, reactions on comments and reports. Contest files stay untouched: the hook is already there.
- **Learn v2 cannot tell the learner.** `useProblem` never sends `?contest=` (`web/src/learn/data.tsx:407`), so `problem.contest` is always null there; the page just sees empty extras. The comments endpoint should answer its own state, for example 403 `contest_running` with the words "Discussion opens when the contest ends", so no field is added to the problem payload. Do not name the contest or its end time from an unpublished contest.
- Freeze both reading and writing while locked, and staff replies too. Existing posts come back after. A failed `liveContestProblems` read should refuse, not open.
- Checkpoints and timed mocks: the mock says discussion is off until the set is submitted (`mock-v3/app/src/screens/checkpoint.tsx:121`). No such screen is built; note it for TP7.

## 6. Markdown safety, code blocks, spoilers

**Renderer: brand `Markdown` (`brand/src/markdown.tsx:916`).** It builds React elements and never HTML; unknown syntax stays text. Links are only absolute http(s), re-read by the URL parser (`linkHref` `:398`), opened with `rel="noopener noreferrer"` (`:460`). Quotes nest at most 3 deep (`:173`). Reading is linear in the text by design (header comment). Tests: `web/src/components/Markdown.test.tsx`. The old page already draws comments with it. So XSS is handled; what follows is about **people**, not scripts:

| Point | Today | For TP2 |
|---|---|---|
| Links | any http(s) link, live, no `nofollow ugc` | add `rel="nofollow ugc"` through a new optional prop (the renderer is shared with exams: additive only); limit links per post; consider plain text links for accounts with no solved problem |
| Look-alike text | link label may be a different address (`[parikshaa.in](https://evil…)`) | show the host after the label in user text |
| Official-looking blocks | `> [!NOTE]`, `[!SUMMARY]`, `[!STEPS]` draw our own callouts (`:176`) | draw as plain quotes in user text, or a learner can pose as the platform |
| Headings | `#` to `####` from level `headingBase` 3 | start at 5 or draw bold: comments must not break the page outline |
| Pictures and dry runs | `[[img:key]]`, `[[visual:id]]` stay text unless the page passes `embeds` | never pass `embeds` |
| Code | fenced blocks with copy; toned and numbered only with `codeLines`, from a lazy chunk | keep fenced code + copy; toned code optional. `<pre>` needs `tabIndex=0` and a label for keyboard scrolling (peer solutions do this) |
| Lesson Run button | `codeAction` | do not pass: a stranger's code should not have a Run button |
| Control characters | none removed: a NUL byte probably fails in Postgres as a 500, and right-to-left overrides can disguise text (not run) | strip C0 controls except tab/newline, and bidi controls; count length after |
| Language | content may be Hinglish or English | wrap in `data-content`; no translation, no language field needed |

**Spoilers: nothing exists**, in the renderer, table or API. The mock has the look: a striped box, eye-off icon, "Contains a solution. Tap to show." (`mine.tsx:364-369`, `career.css:612-627`), and the rule "Hide full solutions behind a spoiler" (`mine.tsx:391`).

- Recommend a **per-post boolean**, not new Markdown syntax: `blocks()` is copied character for character into `api/src/content-markdown.ts` and compared by a test, so new syntax would touch the content gates.
- Author ticks "Contains a solution"; the composer ticks it when the post has a fenced block; a moderator can set it (mock: "Hide as spoiler").
- **A CSS-only spoiler leaks.** Peer solutions open only with the editorial (solved, or 3 wrong tries: `#editorialOpen` `practice.ts:1047`). If a spoiler post's body is in the JSON, discussion goes round that rule. Server should send `{spoiler: true, body: null, locked: true}` until the viewer's editorial is open, then the body with a tap to reveal. A problem with **no editorial** never opens by that function (`:1050`), so use "solved or 3 wrong tries" without the editorial condition.
- The reveal is a button with `aria-expanded`, not a clickable `div` as in the mock.

## 7. What the mock and the study show

- **Problem page mock has no Discussion tab:** Problem, Editorial, Submissions (`screens/problem.tsx:235-239`, SQL `:876-880`). USER-FLOWS `:160`, `:165` lists Discuss among the tabs, and `:282` asks for "spoiler tag, code block, upvote" per problem. The lesson mock has none either. So the tab, the thread and the composer need a small design entry in DESIGN-SYSTEM (§8/§8a) before code, per TUF-PARITY §3.
- **Community mock** (`screens/mine.tsx:314-430`): cards with upvote count, avatar + name, "Answered" badge, title, tags, reply count, spoiler box, a House rules card. Upvote only, no downvote. It uses real-looking names; ours must follow opt-in.
- **Console mock** (`admin/a-people.tsx:446-650`): strip (open flags, posts today, active bans), tabs Flags / Experiences / All posts / Mutes & bans; flag card with reason, count, place, age and four actions: Keep, Hide as spoiler, Mute 7 days, Ban; posts table with votes, replies, state, pin, hide. "Every action tells the person why" (`:455`). Ban needs a second person, 48 h (`a-security.tsx:613`).
- **TUF-STUDY-DEC:** Editorial/Discussion tabs beside a lesson (`:77`); "comments, replies, likes" under a long page (`:80`); the user's own posts page, empty (`:215`). The problem tabs it lists are Problem, Solution, Submissions, Peer Solutions (`:110`), no Discussion. There is nothing on sorting, spoilers, reporting or moderation: those are ours to decide. Use only the pattern, not names, copy or colours; `feature-names.test.ts` bans the reference's feature names.
- Open planning still wants a code of conduct, spoiler rule, report SLA and moderators (`docs/learn/OPEN-PLANNING.md:38`), and a content licence line for discussions in the Terms (`:33`).

## 8. Suggested shape (for the planner)

### 8.1 Migration

Two workable homes; **the coordinator must choose before the seam is written**:
- **Recommended:** staff role CHECK (moderator + finance) in 0101 and discussion tables in 0102 beside the leaderboard. 0102 is then "what learners show each other", sharing one opt-in rule.
- Or everything of row 42 in 0101. Either way write it once, in the seam, with `lock_timeout` as 0100 does.

DDL needed (extend `practice_comments`, keep its name, rows and routes):
- `lesson_id text` with FK, `problem_id` nullable, CHECK exactly one; `parent_id` self FK, one level only.
- `spoiler boolean NOT NULL DEFAULT false`, `edited_at`, `deleted_at` (by its author), `held_at`, `hidden_by`, `hidden_reason`; the learner read policy must also exclude held and deleted (`0013:194`).
- `learn_comment_reports` shaped as `prep_experience_flags`: reasons answer_given_away, rude, spam, personal_details, other; one per learner; `resolved_at`, `resolved_by`.
- `learn_mutes` (learner, until, reason, by, lifted_at): the API refuses to post and says why and until when.
- Likes: widen `learn_reactions.kind` with `'comment'`. Erasure and RLS then already work; only +1 accepted for comments. Add a grouped count.
- Indexes: `(org_id, lesson_id, created_at)`, `(org_id, created_at DESC, id)` for the queue.
- Old rows: nothing to backfill if names are resolved at read time; stop showing the stored `author_name` for learners.

### 8.2 API

- Shared for `kind` problem and lesson: `GET` threads (keyset `before`, 20 a page, newest or most liked; replies nested, capped), `POST {body, spoiler, parentId?}`, `PATCH` and `DELETE` own, `PUT :id/like`, `POST :id/report`. Return `mine`, `canEdit`, `likes` (through the floor), `author {name, username} | null`, `fromStaff`, `locked`.
- Keep the old `GET/POST …/comments` answering while the old site lives, but with the same locks and name rule.
- Put new code in `learn-discussion.ts`, `learn-discussion-routes.ts`, `learn-discussion-store.ts`, not in the 1,700-line `practice.ts`; it needs a small public method there for "may this viewer see it" (published, contest lock, tries).
- Staff: queue (reported first), search, by author, hide with reason, set spoiler, keep, mute, lift mute, reply under a parent. Each audited with its reason.
- `learn-config` key `discussion` with per-site state (`off`, `read`, `on`), one reader in `TP1_READERS` style (`learn-config.ts:371`); an old saved setting reads as the default. `read` lets the owner stop new posts at night or during trouble without hiding threads. Default: **off** (see §10).
- House rules text: a config string, shown above the composer.

### 8.3 Names and opt-in

Rule from the coordinator: nothing shows a learner to others unless they opted in. So: username (linked) if the profile is public; otherwise "Learner". Never `learner.name`, never the rating title unless public. In a thread, two private authors must be tellable apart: "Learner 1", "Learner 2" numbered within the thread, computed on the server and never an id. The composer says how the post will be named before it is sent. Staff see the real account in the console. Staff replies show "Parikshaa team" or the staff name: decide (today it is the staff member's full name).

### 8.4 Telling people

USER-FLOWS `:277` wants "discussion reply" notifications. Push and email exist only for study reminders (`prep-engage.ts`; `#notify` `:94`), and there is no in-app bell in Learn v2. Leave out of TP2, except: show an author that their post was hidden and why, on the post itself (they must be able to read their own hidden post, which RLS and `comments()` do not allow today).

## 9. Gaps and risks

**Must fix with row 42 (live today)**
1. **Contest leak:** reads and posts stay open on a problem in a running contest (§5).
2. **Real names public, without opt-in,** to signed-out visitors (`practice.ts:1441-1449`, `:1457`). This is live on any open site. The switch and name rule must cover the old site's endpoint as well as the new one.
3. **Deletion leaves name and text** (§1.3). Fix `eraseLearner` in the same PR: blank the body to a fixed "Deleted by its author" text when it has replies, else mark deleted; replace `author_name`. Clean up past erasures in the migration (`learners.erased_at IS NOT NULL`).
4. **Wrong permission:** recruiter and API keys can hide; content reviewers cannot see (§3.2).
5. **Spoilers:** a posted solution is visible before the editorial opens (§6).

**Backend**
6. `comments()` takes the **oldest 500** (`ORDER BY created_at ASC LIMIT 500`, `practice-store.ts:1350-1357`): from the 501st, new comments never appear, with no sign to the poster. The staff list stops at the newest 500, so older reported ones cannot be reached.
7. `staffComments` loads whole problems with tests and editorials for titles (`practice.ts:1685-1688`), and `people` loads all ratings: use briefs (`problemBriefsByIds`) and rated ids only. The speed lane owns briefs; use its functions, do not change them.
8. `#inRunningContest` reads up to 500 contests per call (`practice.ts:1032`); calling it on every thread read adds load. Cache a few seconds, as `liveContestProblems` does.
9. Comments are open and uncached: no per-address read limit on the route. Paged reads need one, plus `cache-control: private, no-store` once `mine` is in the answer.
10. Nothing stops a double post on a slow phone. Accept a client id, or refuse the same body by the same learner within a minute.
11. The FK from comments to problems/lessons has no cascade, so a content purge that deletes a row with comments fails. I found no such delete in the store's code today; keep it in mind for retire/purge.

**Moderation and law**
12. No mute or ban for a learner exists anywhere; `suspended_at` is for organisations only (`0067_company_ids.sql:24`). Without mute, hiding is the only answer to a spammer. A full ban with a second person's approval has no 4-eyes machinery for learners: leave it out, ship mute.
13. Three reports hold a post: three friends can silence someone. Mitigate: only verified, active learners' reports count; staff replies cannot be held; a "keep" stops the same reasons re-holding it.
14. Personal data (phone, email, college roll number) in posts by learners who may be under 18. Warn in the composer and refuse obvious phone numbers and emails; give "personal details" its own report reason and top place in the queue.
15. **DPDP under-18 review:** peer solutions and the public leaderboard wait for it. Discussion is the same kind of exposure plus contact between strangers. The coordinator's defaults do not mention it: ask (§10).
16. Someone must read the queue. With no moderator hired and no SLA, open discussion is unattended. Show the oldest open report's age on the console Dashboard before switching on.
17. Terms/Privacy text needs a line on posts (licence, removal, how long hidden posts are kept).

**UI**
18. Six tabs in a 300 px pane (§4.1). 19. No design for thread, composer or report dialog (§7). 20. All five states, phone, offline (draft kept, posting waits), focus return after post/reveal/report, `role=status` on success. 21. An empty thread on every one of some 3,600 problems looks dead: say "No questions yet" and invite one, and show no count below the floor. 22. Old site: once Learn v2 has the tab, the old `Discussion` tab (`PracticeApp.tsx:818`, `:891`) must obey the same switch.

## 10. Decisions needed (with the default I would take)

| # | Question | Default |
|---|---|---|
| D1 | Migration home for discussion and roles | roles in 0101, discussion in 0102 |
| D2 | Is discussion off until the DPDP review, like peer solutions? | Ship built, **off**; owner turns on |
| D3 | Close the old site's comments at the same time? | Yes, same switch. It removes something visible today, so tell the owner first |
| D4 | Name for a private profile | "Learner 1", "Learner 2" in the thread |
| D5 | Signed-out visitors read threads? | Yes when on, spoiler bodies withheld; no posting |
| D6 | Lessons in the first cut? | Yes: the row covers both and the table changes once |
| D7 | Downvotes | No, likes only (mock and study agree) |
| D8 | Staff name on replies | "Parikshaa team" to learners, the person in the audit |
| D9 | Does `author` keep moderation? | No: owner and moderator |
| D10 | Edit window | Own post any time, "edited" shown; not once reported |
| D11 | 2-step sign-in to moderate | Yes, as for peer solutions |

## 11. Tests and files a lane would own

- **New:** `store/src/learn-discussion-store.ts`, `api/src/learn-discussion.ts`, `api/src/learn-discussion-routes.ts`, `web/src/learn/discussion.tsx` + `.css`, `console/src/components/DiscussionAdmin.tsx` + `.css` (lazy; the old `Discussion` leaves `Practice.tsx`, which is capped at 18.5 KB, `bundle-budget.json:129`), each with tests.
- **Seam only (hubs):** `staff-auth.ts`, `schemas.ts`, `identity-store.ts`, `learn-config.ts`, `client.ts`, `data.tsx`, `fake-api.tsx`, `server.ts`, `assemble.ts`, console `api.ts`, `App.tsx`, `learn-nav.ts`, `Practice.tsx`, `Admin.tsx`, `actions.ts`, `docs/openapi.json`, `bundle-budget.json`. Rewards (Finance) and leaderboard lanes touch several of these.
- **Existing tests that pin today's behaviour and will change:** `api/src/practice.test.ts:547-585`, `store/src/practice-store.test.ts:376-382`, `e2e/tests/practice.spec.ts:98-111`, console `Practice.test.tsx:317`, web `PracticeApp.test.tsx:285`, shots `practice-04-discussion` and `console-26-practice-discussion` (`e2e/screenshots/practice.shots.ts:236`, `:393`).
- **Must-have cases:** contest lock for a practice and a proctored contest, read and post, old and new endpoints; spoiler body absent from the JSON while locked; private profile never sends the name; erase; other tenant reads nothing; muted learner gets the reason; recruiter and API key refused; the 501st comment appears; report once, not one's own, hold at three, keep; axe on both pages and the console at 1440, 390 and 320 px.

**Size:** the plan says M for row 42. With lessons, replies, reports, mute, the role and the five fixes it is closer to L. If it must be cut, drop in this order: pinning, "most liked" sort, editing, lessons. Do not drop the locks, the name rule, erasure, reports or the permission change.
