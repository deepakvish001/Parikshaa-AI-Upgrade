# Learn launch: one build plan for bilingual content, dry runs, pictures, tests and the content manager

## 0. Owner ke liye saar (Hinglish, 2 minute)

**Kya banega.** Learn launch ke liye ek hi content pipeline par ye sab:

1. **Do bhasha:** har chapter, sawaal, editorial, hint, MCQ, dry-run caption aur picture ka alt **simple English aur
   Hinglish** dono me. Learner "Padhne ki bhasha" switch se chunta hai. Upload par gate check karta hai ki dono bhasha
   poori hain, numbers aur code dono me same hain, aur koi link anjaan site par nahi jaata.
2. **Dry run animation (slider se behtar):** dry run item ke apne Python reference ko sach me chala kar banta hai (haath
   se nahi), isliye galat nahi ho sakta. Player SVG par step-by-step animation hai: Play, Next, keyboard, table view,
   phone (320 px) par bhi. Sasta phone dekh kar animation halki ho jaati hai. Dry run hamesha editorial ke lock ke peeche
   rehta hai: bina solve kiye solution nahi dikhta.
3. **Pictures:** jis sawaal ko picture chahiye (aptitude figures, diagrams), wo bundle me upload hoti hai. Server use
   jaanchta hai, ek alag sandbox process me WebP (1600 px + phone ke liye 800 px) banata hai aur private bucket me
   rakhta hai. Locked picture (editorial, lesson, premium) sirf signed link se milti hai.
4. **Admin panel (Content):** har item dhoondo, dekho, dono bhasha me edit karo, naya banao, publish/unpublish,
   retire, purani version par wapas jao, review karo, bulk me kaam karo, export karo, tests ka coverage dekho, picture
   library chalao, aur do logon ki approval se hi permanent delete. Har kaam audit me jaata hai.
5. **Compiler aur tests:** har sawaal me basic, edge, corner, hard aur long tests (level ke hisaab se 15 se 50).
   Bade tests (2·10^5 numbers, kai MB) ab chalenge. Har bhasha ka apna time limit hoga, ek gate O(n²) ko pakdega, ek
   mutation gate kamzor tests pakdega, aur lesson ke hands-on task me bhi kam se kam 8 tests honge.
6. **Security:** naye roles (Content editor, Content reviewer). Publish, review, delete aur export ke liye 2-step
   sign-in zaroori hai. Plus, editorial aur contest ke lock har raaste par lagenge, lesson ke quiz aur hands-on par bhi
   (ye aaj khule hain). Ek item ka publish ek hi transaction me hota hai. Picture aur test ki bytes ka hash har baar
   check hota hai, rate limits lagte hain, aur purane exam-permission wale raaste band hote hain.
7. **Curriculum ke launch items (DSA-CP §16):** 13 stage aur 60 module, checkpoint ka reserved pool, timed checkpoint,
   Java starter me `In` class ka fold, aur Hinglish glossary.

**Kis kram me.** Phase 0 me plan, CI split aur mock. Phase A me format v1.1 aur gates bante hain; iske baad content
factory likhna shuru karti hai (**M1**). Phase B me 1000+ sawaalon ka scale, lesson-child lock, bade tests, TL gate aur
mutation gate aate hain. Phase C me dono bhasha aur dry run publish hote hain (**M2a**: yahan se DSA content publish
ho sakta hai). Phase C' me pictures (**M2b**). Phir Learn screens (**M3**) aur Content admin (**M4**) saath-saath
bante hain, aur aakhir me launch items aur final sweep (**M5**).

**Size.** 57 slices hain, har ek ek PR (P34 optional, P40 sirf premium problems bechne par). Andaaza, agar 2–3
worktree parallel chalein: M1 ~2–3 hafte, M2a ~6–8 hafte, M4/M5 ~13–16 hafte. P00 me budget aur CI ka naap lene ke
baad ye pakka hoga. **P00 ka naap (29 Nov, §4b):** budget ki har line hari, par Learn ke chunks me sirf 0.2–1.1 KB jagah
bachi hai (har UI slice apni line usi PR me badhayega); CI ka e2e job 18 se 39 minute (seema 45), aur farq browser
install ka hai (0.6 se 22.8 minute). Isliye P00b (e2e do job me, browsers ka cache) jaldi chahiye, aur uske liye
GitHub Actions minutes (O38). Andaaza abhi wahi hai. 920 sawaal likhne ka kaam isi ke saath content factory me chalta hai.

**Aapko kya tay karna hai** (sab "Ruka hua kaam" me jayenge, §9): dono bhasha har naye upload me zaroori (O1); launch
cut S0–S3 = 920 sawaal + 78 checkpoint pool (O13); launch par premium problems nahi, isliye P40 nahi banega (O15);
mutation gate har level par ≥ 95% (O14); kaun publish karega (Owner + Content reviewer, O16); jab tak aap akele hain,
self-publish (O17); review rule (O18); links ki allow-list (O35); hands-on me ≥ 8 tests (O36); checkpoint, timed set
aur glossary launch se pehle (O37); mock aur player ka look (O23).

**Aapko kya dena hai:** (1) **Supabase secret keys abhi rotate karein**: 2 Oct ko chat me aayi thi, aur picture aur
test buckets (P11, P37) ka staging deploy isi par ruka hai (O28). (2) Apne account par 2-step sign-in (TOTP) chalu
karein; P06 ke baad bina iske publish nahi hoga (O33). (3) Mock dekh kar haan (O23). (4) 10 sample chapters ki
manzoori aur factory ka kharcha (O24). (5) Reviewers ke naam aur ghante (O25). (6) Production runner machines aur
Judge0 ya apna runner (O26). (7) Supabase Pro + PITR, backups ki doosri jagah (O27). (8) CDN purge ke liye Vercel
token (O34). (9) GitHub Actions ke minutes (O38). (10) Razorpay, legal pages, SMTP aur AI key launch se pehle
(O29–O31).

**Review:** security aur feasibility review ke 69 points sab lage hain. 6 thode badle hue roop me lage, wajah §11 me
likhi hai. Koi point poora reject nahi hua.

---

Integrated plan, 29 Nov 2026, revised after the security and feasibility review the same day. Inputs: the four
feature designs in this folder (`F1-bilingual.md`, `F2-dryrun.md`, `F3-media.md`, `F4-manager.md`, each with a
"Review amendments" section that this plan supersedes where they differ), the curriculum draft
`docs/content/curriculum/DSA-CP.md` + `dsa-cp.json` (untracked in the working tree), and the code on
`claude/learn-v2` at `5539435` (docs-only commits since). No repo file was changed. The highest migration on every
branch is `0075_content_uploads.sql`, so this plan's migrations start at `0076`.

**How to read a slice.** Each slice in §5 names: **Design** (the design-doc sections and amendments it implements),
**Files**, **Behaviour** (what changes for users and the API), **Tests**, **Checks** and **Done when**. A slice is
meant to be implementable from this plan plus the cited design sections. Where a design and this plan differ, this
plan wins. Review items are cited as `VS<n>` (security lens) and `VF<n>` (feasibility lens); §11 maps every item.

**What the owner asked (29 Nov 2026), and where each ask lands:**

| # | Ask | Slices |
|---|---|---|
| 1 | Every chapter in simple English **and** Hinglish | P02b (format), P03 (gates L1–L15), P07 (samples), P09, P19, P21 (store, publish, API), P24 (Learn switch), P26/P29a (console), P43 (rule on) |
| 2 | Dry-run animation, "slider or better" | P04 (traced from the reference, gate 12), P12, P15 (animated player), P20a, P22, P25a, P26 (reviewer preview), P34, P47 (tree/graph/list later) |
| 3 | Every topic, small and big, in sequence and in detail | P02b (`lesson.course: dsa`, manifest `stages`, checkpoints, glossary), P38 (13 stages, 60 modules), P44 (reserved pool), P45 (timed checkpoints), P46, M1 (content factory on `dsa-cp`), P14 (tables in lessons) |
| 4 | Everything uploaded into the database and served by Learn | Bulk upload (row 141) + P08, P08b (catalogue scale), P16 (gate lane), P19–P23 |
| 5 | Everything secure | P06 (roles, 2FA, legacy writes), P08 (one-transaction publish, fail-closed reuse), P08c (lesson-child lock), locks in P20a–P23, signed pictures P23, P28/P33 (takedown), §8 R3 |
| 6 | Admin panel: add, delete, update, manage | P17, P26–P34 (Content screen), P39 (learner reports) |
| 7 | Compiler running; many tests per question (basic, edge, corner, hard, long) | Gate 2 minimums (`MIN_TESTS`), P03 (hands-on ≥ 8 grouped tests), P16 (content lane), P37 (16 MiB tests, tests by hash), P35g (per-language TL + TL gate), P36 (mutation), P32 (Tests tab), §8 R1 (runner capacity) |
| 8 | Pictures when a question needs them | P02b, P05, P11, P13, P18, P20b, P23, P25b, P28, P33, P41 |

---

## 1. Naming

- **F1** bilingual, **F2** dry runs, **F3** pictures, **F4** content manager. F1 calls F4 "F6" and F3 "F8"; F3 calls F4
  "F6". In this plan they are F1–F4 only. Design amendments are `F1-A1`, `F2-A3` etc. (in each design doc's "Review
  amendments" section).
- Design slices are cited as `F1-S2`, `F3-S5`. Plan slices are **P00–P47** (one PR each; letters such as `P02a`,
  `P08b`, `P35g`, `P35u` are separate PRs). Gates: F1's language rules **L1–L15**, F3's picture rules **M1–M12** (+
  **M2b**), F2's runner gate **12 `visual`**.
- "Integrator" = the session that merges worktrees into `claude/learn-v2`, runs the checks, and owns the shared
  registry files (§6.2).
- "Learn types" = the item types that publish to Learn: `dsa-problem`, `sql-problem`, `mcq`, `lesson`.

---

## 2. Decisions (conflicts between the designs, and review outcomes)

| # | Topic | Decision |
|---|---|---|
| D1 | Picture model | **F3's model** (`content_media`, bytes re-encoded, private bucket `learn-media`, signed URLs, alt per use). F4's library features move onto it: `name`, `default_alt jsonb` (picker prefill only), `retired_at/by_id/by_name`, `blocked_at`, `blocked_approval_id` on `content_media`. F4's per-version `content_media_uses` is replaced by `content_versions.media char(64)[]` (history) + `content_items.media` (current draft) + F3's `content_media_uses` (published). F4's `POST /media` through `QuestionMedia.add` is dropped |
| D2 | Picture cleanup vs rollback | The sweep holds a picture while any version with `first_published_at` lists it, plus the current draft and published uses. A rollback to a version whose picture was swept fails M10 "include the file". A purge empties `content_versions.media` of the purged item (VS12) |
| D3 | Permissions for new admin routes | **P06 ships first**; every new admin route uses `content:read|edit|review|publish|delete|export`, all under `/practice-admin/content/…`, tag "Content (staff)". F2's `PATCH /practice-admin/visuals/:id` → `PATCH /practice-admin/content/visuals/:id`; `GET /practice-admin/visuals` → `GET /practice-admin/content/visuals?problem=|lesson=`. **P06 also moves the legacy Learn-content writes off the shared exam write permission (`exam:write`)**: problems, lessons, quizzes → `content:edit`; anything that sets `published`, changes track order/placement, or sets POTD → `content:publish` (VS6) |
| D4 | Hide a visual / picture use | **Hide** = `content:edit` + reason (removes only). **Show again** = `content:publish`. Audited (`practice.visual_hidden/shown`, `practice.media_hidden/shown`) via `ReasonDialog`. Hide also purges the open picture's CDN copy by tag (D27) |
| D5 | Console text editing in two languages | **F4 wins.** F1's staff PATCH/PUT translation fields and the editor Segs in `Practice.tsx`/`PrepAdmin.tsx` are not built. Translations are edited in `ContentEditor` (P29a). The 409 `managed_by_content` guard on the legacy routes ships in **P10** (before M2a), not P27 (VS6) |
| D6 | Fast path for unchanged runner inputs | **Fail closed** (VS5). `built.inputsHash = sha256(canonical(item with only the declared text-only paths removed))`. Text-only paths: every path F1's `$defs/text` walker yields, `translations`, `media[].alt`, `media[].caption`, `images[].alt`, and visual `alt`/caption/label — **except** base-language MCQ `options` and numeric `answer`/`unit` (answer keys). Any other differing byte (correct, tolerance, checker, limits, schema_sql, datasets, solver, sets, starters, test_plan, lesson `code`, `hands_on`, visual data, …) triggers a full run. Equal `inputsHash` and current `GATES_VERSION` → `built` reused, report says "runner checks reused from vN". Rule and `GATES_VERSION` live in `content-gates.ts` (P08) |
| D7 | Visual rebuild key | Each visual's own `inputsHash` = hash(Python reference, the visual's spec, both languages' caption templates, the traced input, harness version). Unchanged → doc reused; changed → only gate 12 reruns |
| D8 | Marker helpers | One module `packages/core/src/content-markers.ts` (P08), exported from `browser.ts`: marker regexes (`[[visual:id]]`, `[[img:key]]`, `[[code-tabs]]`), `splitMarkers`, `withMarkerAlt(md, {visuals, media}, lang)` (escapes ``\ ` * _ [ ] ( ) < > # ! |`` in alt and caption before splicing, VS17), `lockedWithOf(type, fieldPath)`. **Every DSA visual is `editorial`**; gate 2 refuses a `trace@1` visual or any visual with `code` outside `editorial` (DSA) or `sections[].body` (lesson) (VS1). One-frame statement visuals (F2-S8, later) carry no `code` |
| D9 | Lock seam | One seam `packages/api/src/content-view.ts` (P08), used by `PracticeService.problem()`, `run`, `submit`, `PrepService.lesson()`, `takeLessonQuiz()`, the visual and picture routes and Sahayak's `#problem`. Fixed order: **localize (F1) → premium lock (P40) → lesson-parent lock (D23) → editorial / Plus / contest locks → embeds (F2, F3) → marker fallback (unless `embeds=1`, VF17)**. Lock rules in `content-locks.ts` (`editorialOpen`, `lessonOpen`, `openUses`) |
| D10 | Rendering markers in Markdown | `@parikshaa/brand/markdown` gets **callbacks only** (VF5): `embeds?: { media?: (key: string, inline: boolean) => ReactNode; visual?: (id: string) => ReactNode }`. `markdown.tsx` only splits markers and imports nothing new (it is in the web entry chunk). Without `embeds` markers stay text. The web `visuals.tsx` (Learn chunks) supplies both callbacks |
| D11 | Tables in Markdown | P14 adds GFM pipe tables (header + `|---|` separator only) as elements, never HTML. A legacy (untraced) dry run renders as a Markdown table again |
| D12 | Language codes | `packages/core/src/text-language.ts` (P02b), exported from `index.ts` **and** `browser.ts`: `TextLanguage = "en" \| "hi-Latn"`, `Bi = Partial<Record<TextLanguage, string>>`. No `hi` (Devanagari) key until the owner wants it. UI `hg` → content `hi-Latn` in `packages/web/src/learn/text.ts` |
| D13 | Console screens | One `MediaLibrary.tsx` as **Content → Media**. P08 extracts `content-shared.tsx` from `BulkUpload.tsx`. New console code lives in lazy chunks only: client methods in `packages/console/src/content-api.ts` (a `ContentClient` over `ConsoleClient`'s fetch), kit pieces in `components/content-kit.tsx` (`Toolbar`, `Pager`, `Gate`, `ReasonDialog`, `useSelection`, `BulkBar`, `FourEyes`); `App.tsx` imports Content screens lazily; `Home.tsx` gets audit words from a small map (VF3) |
| D14 | Where `SiteWriter` and intake live | Moved early in P08: `intake()` in `content-uploads.ts`; `SiteWriter` + `publishCurrent(actor, key, expect)` in `content-site.ts`. **Every publish path** (item publish, Bulk upload tab, `/bulk`, rollback-with-publish) goes through `publishCurrent` with a required `expect {version, hash}` (VS17) |
| D15 | Rules in two places | The validator takes gate 1 (`schemaProblems`, ajv) and gate 2 (`ruleProblems` and the rule modules it calls) from `packages/api/dist/` (P02a). New rules exist once, in `packages/api/src/content-*.ts` |
| D16 | Gate names in reports | `language` (L1–L15), `visual` (gate 12), `media` (gate 13, at intake), `time-limit` (P35g), `mutation` (gate 10, P36). Words added to `GATE_WORDS` in P02a |
| D17 | Where the switches live | Own modules so parallel slices do not share `content-rules.ts`: `REQUIRED_TEXT_LANGUAGES`, `LINK_HOSTS` in `content-text.ts`; `DRY_RUN_TRACE_REQUIRED` in `content-visual-rules.ts`; `HANDS_ON_TESTS_REQUIRED` in `content-rules.ts`; `V11_PUBLISH_READY`, `PREMIUM_PROBLEMS_LOCKED` in `content-publish-rules.ts`. `MCQ_IMAGES_PASS` moves to `content-media-refs.ts` (P02a) and is deleted in P18 |
| D18 | When the rules turn on | `DRY_RUN_TRACE_REQUIRED = true` from P04. `REQUIRED_TEXT_LANGUAGES` flips in P43; meanwhile every launch bundle declares `manifest.languages: ["en", "hi-Latn"]`. **L1 applies to Learn types only** (VF9). A later version of an item published with fewer languages needs at least the published version's languages; a missing new language is a warning unless the base text changed by more than 20% (VF28) |
| D19 | Publish failure part-way | One item's publish is **one transaction** (VS4): the problem/lesson row and children, `content_visuals`, `content_media_uses` and `markPublished` commit together or not at all; the previous version stays live and the route answers the error. Track placement is written after commit. Learn still renders any marker without a row as its alt |
| D20 | Curriculum format needs (DSA-CP §16) | Folded into P02b: `lesson.course: dsa` (#1); `dsa-problem.expected_from: "python" \| "cpp"` (#10; Python reference stays required); manifest `tracks[].stages` (13 stages over 60 modules); `reserved` on dsa-problem/mcq and manifest `tracks[].checkpoints[]` (#4, #7); `glossary[]` (#18); `hands_on[].tests[].group` (VF29). L0 editorial exemption (#15) is a rule keyed on `level`, in P03 |
| D21 | Shared test files | Each slice adds its own test files. P08 adds `packages/e2e/tests/content-support.ts` with a Playwright `globalSetup` that uploads and publishes ONE v1.1 fixture bundle (cpp, java, python references only) into a dedicated org; content specs read from it and run on Chromium only (VF6). Only P04 edits the fake runner in `testing/content-fixtures.ts` |
| D22 | Migration numbers | One sequence, assigned in §3. It supersedes every number in the design docs |
| D23 | Lesson children | A lesson's quiz MCQs and hands-on tasks are practice problems with `parent_lesson_id` (P08c). The parent lesson's lock applies on `problem()`, `run`, `submit`, visuals, pictures and Sahayak (403 `plus_required`); children are left out of learner lists and never served on the open picture path (VS3) |
| D24 | Lesson pictures | **Never on the open path** (VS2): `content_media_open()` serves only `statement` uses of published, public problems that are not lesson children. Lesson pictures always get signed URLs, minted after `#locked`. M12 is an error; a premium lesson inside the free modules or a public lesson after them is refused at publish (`placement_tier`) |
| D25 | Large tests | Runner caps 16 MiB per input and expected output; tests over 64 KB live in the private bucket `learn-tests` and travel as hashes; the runner caches tests by hash (`PUT /tests/:sha256`). Built in Phase B, **before** publishing opens (VF2) |
| D26 | Where gates run | Content gates (harness, TL, mutation) always run on the own runner image (Python 3.11) through `CONTENT_RUNNER_URL` or the local runner, never Judge0 (VF23) |
| D27 | Picture caching | Open pictures: `Cache-Control: public, max-age=3600`, `Vercel-CDN-Cache-Control: max-age=86400, stale-while-revalidate=600`, `ETag`/304, a cache tag `lm-<sha>` purged on hide, unpublish, retire, block and on a re-publish that drops a use (VS9). Signed pictures use a separate path `/api/learn-media/s/…` that the CDN never caches (VS10). The in-process LRU holds bytes only; every request re-checks whether it may be served (VS11) |
| D28 | Untrusted code and bytes | The validator runs bundle code only in a sandbox by default (`--unsafe-local` is explicit) (VS21). Image decoding runs in a child process with an empty environment and rlimits, in the worker phase (VS14, VF19) |
| D29 | Gate strength before publishing | The TL gate (P35g) and mutation gate (P36) land in Phase B; `GATES_VERSION` reaches its launch value (3) before M2a, so nothing published is re-gated for them (VF11) |
| D30 | Publish readiness | `V11_PUBLISH_READY = {translations, traceVisuals, media, reserved}` refuses an item whose new parts Learn cannot show yet (409 `needs_platform`); P19, P20a, P20b, P44 flip them (VF18). `PREMIUM_PROBLEMS_LOCKED = false` refuses `tier: premium` dsa/sql/mcq (409 `premium_unsupported`) until P40 (VS19) |
| D31 | Who may read the bank | Full item JSON, version JSON, tests, activity and export are person-only; export also needs `content:export` (TOTP, audited). API keys may upload, read their own upload reports, `/check` and save drafts only (VS16) |
| D32 | Two-step sign-in | `can()` refuses `content:publish`, `content:review`, `content:delete`, `content:export` to a user without TOTP (403 `two_factor_required`) (VS8). Built in P06 |

---

## 3. Migrations (one sequence after `0075`)

The migrator (`packages/store/src/migrate.ts`) applies every file not in `schema_migrations`, sorted by name. A higher
number may merge before a lower one only when it does not depend on it (marked "independent").

| File | Slice | Contents | Depends on |
|---|---|---|---|
| `0076_content_roles.sql` | P06 | `staff_users` / `api_keys` role CHECKs with `content_editor`, `content_reviewer` (keys: `content_editor` only); `staff_users.created_by_id text` (VS29); `audit_log_target_idx (org_id, target, at DESC)`: timed on a production-size copy first; if > 5 s it ships as an operations step (`CREATE INDEX CONCURRENTLY`) and the migration only checks it exists (VF35) | 0075 |
| `0077_lesson_children.sql` | P08c | `practice_problems.parent_lesson_id text NULL`, FK `(org_id, parent_lesson_id) → prep_lessons (org_id, id) ON DELETE SET NULL`, partial index `WHERE parent_lesson_id IS NOT NULL`; backfill from `content_items.children` joined on `content_items.lesson_id` | 0075 |
| `0078_content_tests.sql` | P37 | `content_test_blobs (org_id, sha256 char(64), bytes integer, object_key text, created_at)` staff-only; nothing learner-readable | independent |
| `0079_text_languages.sql` | P09 | F1 §3.4: `text_language` + `translations jsonb` with CHECKs on `practice_problems`, `prep_lessons`, `prep_tracks`; `translations` on `prep_modules`; `languages text[]` on `content_upload_items`, `content_items`; backfill from the **published** item (F1-A4, VF16) | 0075 |
| `0080_content_manager.sql` | P10 | F4 §3.4 parts 1–5 (sources, lifecycle and filter columns, `content_versions` with `languages`, `staff_approvals`, `content_items_guard` with `SET search_path = ''`, a `content_versions` guard refusing `item := NULL` without a done `content.purge` approval, `GRANT DELETE ON content_items`), backfills incl. a second `content_versions` row for "published vN + draft vM" (F4-A9, A10) | 0079 |
| `0081_content_visuals.sql` | P12 | F2 §3.5 `content_visuals` with `locked_with IN ('editorial','lesson')` (F2-A1) | independent |
| `0082_content_media.sql` | P11 | F3 §3.4 as amended (F3-A1, A2, A7, A11): `content_media` (+ F4 library columns), `content_media_uses`, `content_media_trash`, `content_media_blocklist (org_id, source_sha256, approval_id, blocked_at)`, `content_items.media` + GIN, `content_upload_items.media`, `content_versions.media` + GIN, `content_media_open()` (statement uses of published public non-child problems, not blocked), `content_media_signed()` (not blocked), `question_media_by_hash` replaced to skip shas blocked in `content_media`; explicit `REVOKE EXECUTE` from `PUBLIC`, `anon`, `authenticated`, `service_role` (when they exist) | 0077, 0080 |
| `0083_track_stages.sql` | P38 | `prep_tracks.free_modules integer NULL CHECK (0–60)`, `prep_modules.stage text CHECK (length ≤ 80)`; stage titles' Hinglish in `prep_tracks.translations` | 0079 |
| `0084_reserved_pool.sql` | P44 | `practice_problems.reserved boolean NOT NULL DEFAULT false` + partial index; `prep_checkpoints (org_id, id, track_id, after_module, title, translations, minutes, pass_percent, sets jsonb)` staff + learner-read-published policy like `prep_lessons` | 0079 |
| `0085_timed_attempts.sql` | P45 | `timed_attempts (org_id, id, learner_id, checkpoint_id, set_index, started_at, ends_at, finished_at, score)`; learner policy on own rows (the `practice_submissions` pattern) | 0084 |
| `0086_content_reports.sql` | P39 | `content_reports` (learner reports on an item; staff-only RLS; inserted through the service) | independent |
| `0087_problem_tier.sql` | P40 | `practice_problems.tier text NOT NULL DEFAULT 'public' CHECK (tier IN ('public','premium'))` + backfill from the published item's `tier` (VF32) | 0080; only if P40 is built |
| `0088_content_import.sql` | launch preview (LP-api, built first) | `content_uploads.source` (`console`, `repo`) and `gates` (`full`, `produce`), `CHECK (gates = 'full' OR source = 'repo')`: the repository's content import (`content-import-cli.ts`, docs/STAGING.md §2a) | independent (merged before 0076–0087) |
| `0089_content_deferrals.sql` | launch preview (import fix, 1 Dec 2026) | `content_upload_items.deferrals integer NOT NULL DEFAULT 0` and `not_before timestamptz`: an item the runner did not take while it took other work is put off (not taken again before `not_before`) and the worker goes on to the items behind it; at `DEFER.looks` looks it fails with a runner problem (content-uploads.ts) | independent (merged before 0077–0087) |

Every new table: `tenant_isolation` RESTRICTIVE + `<table>_staff` policy (0075 DO-block pattern), grants to
`parikshaa_app` only, learner policy only where stated. **Every new function sets `search_path`** (`''` with
schema-qualified names, the 0057 pattern) so the existing migrate test stays green (VF7). **Migrate tests:** P06
replaces the exhaustive `applied` list in `packages/store/src/migrate.test.ts` with `readdir(MIGRATIONS_DIR)` sorted
plus assertions that names are unique and numbered in sequence; each migration's own checks live in a new
`packages/store/src/migrate-<nnnn>.test.ts` (VF33).

---

## 4. Shared modules, components and budgets

### 4a. Modules (built once, reused)

| Module / component | Built in | Used by |
|---|---|---|
| `packages/core/src/text-language.ts` (`TextLanguage`, `Bi`), from `index.ts` and `browser.ts` | P02b | P03, P04, P11, P19–P25, P29a |
| `packages/api/src/content-text.ts` (walker over `$defs/text`, L1–L15, `localizeItem`, `textOf`, `REQUIRED_TEXT_LANGUAGES`, `LINK_HOSTS`) | P02a stub → P03 → P19 | upload, validator, publish, D6 text paths, editor warnings |
| `packages/api/src/content-visual-rules.ts` (existing visual rules moved in P02a) + `content-visuals.ts` (harness program, guard, layout, lint, hash) + `docs/content/tools/viz_harness.py` (→ `content/viz-harness.ts`) | P02a → P04 | upload, validator, P34 |
| `packages/core/src/visual.ts` (`VisualDoc`, guard, lint, `stripVizMarkers`, `describeFrame`), `visual-layout.ts`, from `browser.ts` | P04 | API, brand player, console preview |
| `packages/api/src/content-media-refs.ts` (MCQ-image rule moved in P02a; `collectMedia`, M7–M12), `content-media-inspect.ts` (M1–M5), `content-media-encode.ts` + `content-media-worker.ts` (child process, M6) | P02a → P05, P13 | intake (P18), validator, library (P28) |
| `packages/api/src/content-publish-rules.ts` (`V11_PUBLISH_READY`, `PREMIUM_PROBLEMS_LOCKED`, `placement_tier`) | P02b | `ContentUploads.publish`, then `publishCurrent` |
| `packages/core/src/content-markers.ts` (D8) | P08 | publish, content-view fallback, Sahayak, library, quiz explanations |
| `packages/api/src/content-locks.ts`, `content-view.ts` (D9) | P08 | P08c, P20a–P23, P40, P44 |
| `packages/api/src/content-site.ts` (`SiteWriter`, `publishCurrent`, publish transaction, `testsOf`) | P08 (`testsOf` in P37) | P19, P20a/b, P30, P32, P37, P38 |
| `GATE_INPUTS` text-path rule, `inputsHash`, `GATES_VERSION` in `content-gates.ts` | P08 | P19, P29a, P30, P35g, P36 |
| `packages/api/src/content-tl.ts` (TL rule), `content-mutate.ts` (mutants) | P35g, P36 | gates, validator |
| `PracticeStore.problemSummaries`, `problemById`, `problemIdsBySlug`, `textIndexRows` | P08b | every learner list, SiteWriter, duplicate index |
| `packages/api/src/media-url.ts` (HMAC signer, purpose key `parikshaa-learn-media`, learner id in the payload), `media-purge.ts` (CDN purge by tag) | P23 | learner views, console thumbnails, library, P27/P28/P33 |
| `@parikshaa/brand/markdown` `embeds` callbacks + tables; `@parikshaa/brand/figure` (`Figure`, `srcset`, enlarge `Dialog`, `--figure-mat`) | P14 | Learn (P25b), old practice site, console previews |
| `@parikshaa/brand/dryrun` (`DryRun` player; `peerDependencies` on `@parikshaa/core`) | P15 | Learn (P25a), console `VisualPreview` (P26) |
| `packages/web/src/learn/TextLang.tsx`, `visuals.tsx` (`RichText`, `LazyVisual`) | P24, P25a | lesson, workspace, SQL, aptitude |
| `packages/console/src/components/content-shared.tsx` | P08 | Bulk upload, Content item page |
| `packages/console/src/content-api.ts`, `components/content-kit.tsx` (D13) | P17 (+ P27, P31, P33 add parts) | every Content screen |
| `VisualPreview.tsx`, `MediaLibrary.tsx` + `MediaPicker` + `MediaFields` | P26, P28 | Bulk upload, item page, editor |
| `packages/e2e/tests/content-support.ts` (+ `globalSetup` fixture org) | P08 | every content e2e spec |

### 4b. Bundle budget lines (VF3, VF4)

`scripts/bundle-budget.mjs` fails on a pattern that matches no file and on a built file without a pattern, and its
glob is case-sensitive; Rollup names shared chunks after the module file. So a line is added **only in the slice whose
build first emits the file**, with the measured size + 0.5 KB, and every web/console slice lists its raises in the
same PR.

**P00 measurements (29 Nov 2026).** `npm run build && npm run build:clients && npm run budget`, run inside the check
lock on `3dfa24b`. Every commit after `5539435` is docs only, so this is the code of `5539435`. Every line is green.
Sizes are gzip KB as `scripts/bundle-budget.mjs` prints them (one decimal), against the line in `bundle-budget.json`:

| Package | Chunk | Size / line (KB) | Headroom (KB) | Raised in (table below) |
|---|---|---|---|---|
| web | `index-*.js` (entry) | 123.5 / 142 | 18.5 | none: D10 keeps the entry to marker callbacks |
| web | `index-*.css` (entry) | 18.7 / 19 | 0.3 | P14 (19 → 20) |
| web | `data-*.js` | 15.8 / 16 | 0.2 | P24, P25a, P25b |
| web | `LearnWorkspace-*.js` | 13.6 / 14 | 0.4 | P25a, P35u, P46 |
| web | `LearnApp-*.js` | 10.5 / 11 | 0.5 | P24, P25a, P25b |
| web | `LearnApp-*.css` | 8.6 / 9 | 0.4 | P24, P25a, P25b |
| web | `LearnAptitude-*.js` | 7.3 / 8 | 0.7 | P24, P25a, P25b |
| web | `LearnLesson-*.js` | 5.9 / 7 | 1.1 | P24, P25a, P25b |
| web | `LearnProblems-*.js` | 4.7 / 5 | 0.3 | P24, P25a, P25b |
| web | `LearnSql-*.js` | 2.7 / 3 | 0.3 | P24, P25a, P25b |
| console | `index-*.js` (entry) | 182.3 / 184 | 1.7 | none: new console code only in lazy chunks (D13) |
| console | `index-*.css` (entry) | 18.9 / 20 | 1.1 | none |
| console | `Practice-*.js` | 16.1 / 17 | 0.9 | none: Content is its own screen (P17) |
| console | `BulkUpload-*.js` | 4.1 / 5 | 0.9 | P08 moves code out to `content-shared.tsx`; P17 adds that chunk's line |

Lines this plan does not mean to touch, with 0.3 KB or less left (a slice that does touch them raises them in the
same PR): web `ml-*.js` 11.9/12, `prep-*.css` 2.9/3, `te-*.js` 11.8/12, `data-*.js` (above), `PublicPages-*.css`
0.8/1, `i18n-*.js` 26.7/27, `ta-*.js` 11.7/12, `CommunityPages-*.js` 11.7/12, `LearnAccount-*.js` 3.7/4,
`PublicPages-*.js` 6.7/7, `LearnSql-*.css` 0.7/1; console `Interviews-*.js` 3.8/4, `Sales-*.js` 2.8/3,
`Signup-*.js` 1.7/2. Learn's own words live in `packages/web/src/learn/text.ts`, not in `i18n-*.js` or the locale
chunks, so P24's switch labels land in a Learn chunk.

**CI minutes (P00, VF6).** From the GitHub Actions API, `ci.yml`, the two latest green runs. Both ran the same code
(`f75a404` is `5539435` plus docs):

| Step | Run 46253959488 (29 Nov, `f75a404`) | Run 44323151524 (18 Nov, `5539435`) |
|---|---|---|
| **e2e job, whole** (timeout 45 min) | **18.1 min** | **38.9 min** |
| `npx playwright install --with-deps chromium firefox webkit` | 0.6 | **22.8** |
| `npx playwright test` (29 Nov: 204 tests, 2 workers, 200 passed, 4 skipped) | 10.9 | 9.5 |
| `npm run visual` (29 Nov: 147 images, 1 worker) | 3.6 | 3.5 |
| `npm run perf` | 0.3 | 0.3 |
| `npm run chaos -- 60 3` | 0.3 | 0.3 |
| `npm run load -- 300 1 500 8` | 1.6 | 1.7 |
| Containers, checkout, `npm ci`, build, Postgres client, restore drill, RDS import | 0.8 | 0.8 |
| check job, whole (its `npm test` step) | 11.6 (10.9) | 9.9 (9.4) |

On 29 Nov the Playwright tests summed to 300.7 s on Chromium (68 tests), 402.0 s on Firefox (66) and 574.1 s on WebKit
(66). The slowest specs are `accessibility.spec.ts` (WebKit 123.7 s, Firefox 87.5 s, Chromium 50.1 s) and
`practice.spec.ts` (98.9, 87.4, 60.5 s). **`content-upload.spec.ts`** is one test of **25.5 s**, on Chromium only
(skipped on Firefox and WebKit, two of the four skips).

What this means for P00b: the tests themselves take about 17 minutes (Playwright 10.9 + visual 3.6 + perf, chaos and
load 2.2). The time that varies is the browser install: 0.6 minutes on 29 Nov, 22.8 on 18 Nov, and 8 on 10 Nov (the
comment in `ci.yml`). With the 18 Nov install, an `e2e-browsers` job would take about 33 minutes, so P00b's "each under
30 minutes" needs the browser install made shorter as well as the split, for example a cached `~/.cache/ms-playwright`
keyed on the pinned Playwright version (1.64.1).

| Package | Line | Slice | Note |
|---|---|---|---|
| web | `index-*.css` 19 → 20 | P14 | GFM table rules in `styles.css` (deliberate); figure CSS stays in `figure.css` |
| web | `data-*.js`, `LearnApp-*.js/.css`, `LearnProblems-*.js`, `LearnSql-*.js`, `LearnAptitude-*.js`, `LearnLesson-*.js` | P24, P25a, P25b | measured raises |
| web | `LearnWorkspace-*.js` | P25a, P35u, P46 | measured raises; vite-manifest test: no static import of `dryrun-*` |
| web | `TextLang-*.js` | P24 | new shared chunk |
| web | `visuals-*.js` | P25a | new shared chunk |
| web | `dryrun-*.js` 9, `dryrun-*.css` 2 | P25a | lazy |
| web | `figure-*.js`, `figure-*.css` | P25b (or P14 if a web screen imports it there) | lazy |
| web | `LearnCheckpoint-*.js`, `LearnCheckpoint-*.css` | P45 | lazy |
| console | `index-*.js` stays 184 | every console slice | new code only in lazy chunks (D13) |
| console | `Content-*.js`, `Content-*.css`, `ContentItem-*.js`, `content-shared-*.js`, `content-api-*.js`, `content-kit-*.js` | P17 | |
| console | `dryrun-*.js`, `dryrun-*.css`, `VisualPreview-*.js`, `VisualPreview-*.css` | P26 | |
| console | `MediaLibrary-*.js`, `MediaLibrary-*.css` | P28 | |
| console | `ContentEditor-*.js` | P29a | |

---

## 5. The sequence

Columns: **Needs** = must be merged first; **Beside** = can be built at the same time in another worktree
(file-disjoint apart from §6.2 registries).

| ID | Slice | Design | Needs | Beside |
|---|---|---|---|---|
| P00 | Plan, tracker, owner questions, baseline measurements | all | – | P00b, P01 |
| P00b | CI split, content nightly, visual-update workflow | – | – | P00, P01, P02a |
| P01 | Mock + design-system entries, owner look | F1 §3.8, F2 §3.7, F3 §3.8–3.9, F4 §3.11 | – | everything |
| P02a | Validator on the API's own gates; bundle hardening | D15, F2 §3.4, F3 §3.3 | P00 | P00b, P01 |
| P06 | Content roles, 2FA, legacy writes (`0076`) | F4 §3.7–3.8 + F4-A1/A2/A3 | P02a | P16 |
| P16 | Content gate lane, heartbeats, intake caps | F4 risk 2 | P02a | P06 |
| P02b | Content format v1.1 | F1 §3.2, F3 §3.2, D20 | P06, P16 | P01 |
| P02c | Authoring docs and prompts | F1 §3.10, F3 §3.2 | P02b | P03 |
| P03 | Language gates L1–L15, L0 editorial, hands-on tests | F1 §3.3, §3.6 + F1-A1/A2/A3 | P02b | P02c |
| P04 | Traced dry runs + gate 12 | F2 §3.2–3.4 + F2-A1/A2/A8/A9/A10 | P03 | P05 |
| P05 | Picture checks without encoding | F3 §3.3 + F3-A1/A10 | P03 | P04 |
| P07 | Samples to v1.1 | F1-S10 | P04, P05 | P01 |
| — | **M1: authoring opens** | | P02c, P03–P05, P07, P16 | |
| P08 | Pipeline seams: publish transaction, fail-closed reuse, lock seam | D6, D8, D9, D14, D19 | M1 | P12, P13, P14, P15 |
| P08b | Catalogue scale | VF1 | P08 | P12–P15 |
| P08c | Lesson-child lock (`0077`) | D23 | P08b | P12–P15 |
| P37 | Large tests: runner limits, tests by hash, `learn-tests` (`0078`) | D25 | P08c | P09, P10, P12–P15 |
| P35g | Per-language TL, TL gate, `expected_from` | PROBLEM-STANDARD §4c | P37 | P09, P10, P12–P15 |
| P36 | Mutation gate (gate 10), `GATES_VERSION = 3` | – | P35g | P09–P15, P19–P22 |
| P09 | Text-language storage (`0079`) | F1 §3.4 + F1-A4 | P08c | lane J, P12–P15 |
| P10 | History, lifecycle, approvals, `managed_by_content` (`0080`) | F4 §3.4–3.5 + F4-A1/A7/A9/A10 | P09 | lane J, P12–P15 |
| P12 | Visual storage (`0081`) | F2 §3.5 + F2-A1/A3 | P08 | lane J, P09–P15 |
| P13 | Picture encoder in a child process | F3 §3.3 + F3-A8/A15 | P05 | everything in Phase B/C |
| P14 | Shared renderer: Markdown embeds + tables + `Figure` | D10, D11, F3 §3.8 + F3-A15 | P01 look | Phase B/C |
| P15 | Dry-run player in brand | F2 §3.7.1 + F2-A6/A7 | P04, P01 look | Phase B/C |
| P19 | Publish both languages | F1 §3.5 | P10, P35g | P11, P13, P17, P36 |
| P20a | Publish visuals; marker fallback by default | F2 §3.5 + F2-A1/A3/A13 | P12, P19 | P11, P13, P17, P36 |
| P21 | Learner API: reading language | F1 §3.7 + F1-A8 | P20a | P11, P13, P17, P36 |
| P22 | Learner API: visuals | F2 §3.6 + F2-A4/A5 | P21 | P11, P13, P17, P36 |
| — | **M2a: text and dry runs publishable** | | P22, P36 | |
| P11 | Picture storage + `learn-media` bucket (`0082`) | F3 §3.4, §3.11 + F3-A1/A2/A4/A7/A11/A14 | P10, P08c | P12–P22 |
| P18 | Picture intake (encode in the worker phase) | F3 §3.3 + F3-A7/A8/A17 | P11, P13, P22 | lane W, lane C |
| P20b | Publish pictures | F3 §3.5 + F3-A3 | P18 | lane W, lane C |
| P23 | Learner API: pictures + serving | F3 §3.5–3.6 + F3-A1/A4/A5/A6/A9/A13 | P20b | lane W, lane C |
| — | **M2b: pictures publishable** | | P23 | |
| P24 | Learn: reading-language switch | F1 §3.8 + F1-A5 | P21, P01 yes | lane C, C' |
| P25a | Learn: dry runs | F2 §3.7.2 + F2-A6/A7 | P22, P14, P15, P24 | lane C, C' |
| P25b | Learn: pictures | F3 §3.8 + F3-A15 | P23, P25a | lane C |
| P35u | Learn: time limit of the chosen language | – | P35g, P25b | lane C |
| — | **M3: Learn shows everything** | | P24, P25a, P25b | |
| P17 | Content list + item page (read only) | F4 §3.6–3.7, §3.11 + F4-A3/A8/A11 | P10 | Phase C, C', lane W |
| P26 | Review previews (languages, visuals) | F1 §3.9, F2 §3.7.3 | P17, P15, P22 | lane W, C' |
| P27 | Lifecycle actions + hide/show visuals | F4 §3.9, D4 + F4-A6/A16 | P26 | lane W, C' |
| P28 | Picture library, picture thumbnails, hide picture uses | F3 §3.7, §3.9 + F3-A16 | P27, P23 | lane W, P38 |
| P29a | Editor: routes + JSON editor in both languages | F4 §3.7, §3.11 + F4-A15 | P28 | lane W, P38 |
| P29b | Editor: Form for MCQ and lesson, pictures | F4 §3.11 | P29a | P38 |
| P29c | Editor: Form for DSA and SQL, Duplicate | F4 §3.11 | P29b | P38 |
| P30 | Publish from Content, review rule, versions, rollback | F4 §3.10, §3.12 + F4-A4/A5 | P29c | P38 |
| P31 | Bulk actions and export | F4 §3.7 + F4-A3 | P30 | P38, P44 |
| P32 | Tests tab | F4 §3.7 + F4-A13 | P31, P37 | P38, P44 |
| P33 | Two-person removal and picture block | F4 §3.4 part 4, §3.9 + F4-A6/A7/A18, F3-A7 | P32 | P44, P45 |
| P34 | Visual authoring loop (optional before launch) | F2-S7 | P33 | P44–P46 |
| — | **M4: admin panel complete** | | P17, P26–P33 | |
| P38 | Curriculum track structure (`0083`) | DSA-CP §5b, §15 | P27, P23 | P28–P34 |
| P44 | Reserved pool + checkpoints (`0084`) | DSA-CP §8, §16 #7 | P38 | P31–P34 |
| P45 | Timed checkpoint (`0085`) | DSA-CP §8, §16 #4 | P44, P35u | P33, P34 |
| P46 | Java starter fold + Hinglish glossary | DSA-CP §16 #16, #18 | P35u | P33, P34, P44 |
| P39 | Report a mistake (`0086`) | closes F4's report loop | P33, P38 | P40, P41 |
| P40 | Premium lock for problems (`0087`), only if O15 is yes | CONTENT-FORMAT §12 | P39 | P41 |
| P41 | Picture cleanup, reconcile, takedown runbook | F3 §3.10 + F3-A12 | P33 | P39, P40 |
| P42 | Full e2e, visual and accessibility sweep; docs | all | all above | – |
| P43 | Launch rules on | F1 §3.6 + F1-A2 | P07, P42, owner yes | – |

**Every slice** (CLAUDE.md, LEARN-HANDOFF §1): tracker rows (status, "Kahan", counts) in the same PR, Build log line
after the PR, `docs/LEARN-HANDOFF.md` §3/§5/§6 updated, push after the slice. `npm run check` before every push,
**run alone** (`flock /tmp/parikshaa-check.lock npm run check`). Web/console/brand slices: `npm run build:clients` +
`npm run budget` + `npm run lint:css`, with the §4b lines. Route or schema slices: `npm run openapi` and commit
`docs/openapi.json`. Format slices: `node scripts/content-schemas.mjs --check`. Gate slices: `npm run build && node
scripts/content-validate.mjs content/samples` (sandboxed runner, alone). E2E: Chromium locally, CI runs the rest;
visual baselines from the `visual-update.yml` artifact (P00b). Each slice's PR states the e2e job minutes (VF6).

### Phase 0: plan, CI and look

**P00 · Plan, tracker, owner questions, baseline measurements** (docs only, integrator)
- Files: `docs/PREP-TRACKER.md` ("Plan: aage kya banega" rows per phase in Hinglish: what, why, blueprint section,
  done-when, including P44–P46; "Ruka hua kaam" rows for every §9 owner item, **first O28 key rotation (blocks the
  staging deploy of P11 and P37) and O33 owner TOTP (blocks publishing after P06)**; "Faisle" rows for D1, D6, D10,
  D15, D18, D23–D27 and F2's "frames from JSON, not pictures"), `docs/LEARN-HANDOFF.md` (§3 task rows, §5 next step),
  `docs/HANDOFF.md`; this plan, committed as `docs/learn/launch/PLAN.md`, and the designs, committed as
  `docs/learn/launch/F1-bilingual.md`, `F2-dryrun.md`, `F3-media.md`, `F4-manager.md` (they stay in
  `docs/learn/launch/`, not under the names `docs/learn/LAUNCH-BUILD-PLAN.md`, `F1-BILINGUAL.md` etc. first
  planned); `docs/content/curriculum/` committed.
- Measurements into §4b of the committed plan: `npm run build:clients && npm run budget` on `5539435` (headroom per
  chunk); the e2e job's step minutes from the last green CI; `content-upload.spec.ts` duration.
- Done when: the owner can read the plan row and the open questions; headroom and CI minutes are recorded.
- **Status (29 Nov 2026): done.** Tracker: plan rows 142a–142i, eleven "Faisle" rows, "Ruka hua kaam" rows O28 and
  O33 first and then the rest of §9 in one row, a Build log line; handoff §3/§5/§6/§7; `docs/HANDOFF.md`. The
  measurements are in §4b.

**P00b · CI split and content CI** (VF6, VF36; owner: Actions minutes, O38)
- Files: `.github/workflows/ci.yml` (the e2e job becomes `e2e-browsers` (Playwright) and `e2e-ops` (visual, perf,
  chaos, load, restore drill, RDS import), each with its own Postgres service, run in parallel, 45 min each); new
  `.github/workflows/content-nightly.yml` (build, then `node scripts/content-validate.mjs content/samples --mutate
  --json` on the disposable CI VM (`--unsafe-local` once P02a exists), uploads the report, fails on any item); new
  `.github/workflows/visual-update.yml` (`workflow_dispatch` on a branch: `npm run visual:update -w @parikshaa/e2e`,
  uploads `__screenshots__` as an artifact for the session to commit after review).
- Done when: both e2e jobs are green on a no-op PR, each under 30 minutes; the nightly report is uploaded.

**P01 · Mock and design-system entries, owner look** (docs only; gates P14, P15, P24, P25a/b, P26+)
- Files: `docs/learn/mock-v3/app/src/screens/{problem,editorial,lesson,aptitude}.tsx` (reading-language `Seg`;
  dry-run player with array, stack, grid layers, phone layout at 390 and 320 px, table view, EN/HG; figure on the paper
  mat, picture options, enlarge dialog; a Markdown table; a timed checkpoint screen; glossary toggle),
  `docs/learn/mock-v3/app/src/admin/a-content.tsx` (Content list, item tabs, editor language `Seg`, Media tab, Visuals
  preview drawer, Approvals), shots in `docs/learn/mock-v3/screens/`, `docs/learn/DESIGN-SYSTEM.md` §8 (`TextLangSwitch`,
  `DryRun`, `Figure`, Markdown table, `Toolbar`, `Pager`, `Gate` incl. "Needs two-step sign-in", `ReasonDialog`,
  `BulkBar`, `FourEyes`, checkpoint timer), `--figure-mat` token, `docs/learn/VISUAL-STYLE.md` (F2 Q3).
- Checks: `node a11y.mjs` (1440 + 390 + 320, both themes, en/hg) 0; `node qa.mjs` overflow and console errors 0.
- Done when: the owner says yes to the switch, the player, the figure mat, the checkpoint screen and the Content screens.

### Phase A: format and gates (the content factory depends on this)

**P02a · Validator on the API's own gates; bundle hardening** (no format change; VF14, VF15, VS21, VS25, VF27)
- Design: D15; F2 §3.4 "Offline validator"; F3 §3.3 last paragraph.
- Files: `scripts/content-validate.mjs` (gate 1 = `schemaProblems` (ajv) and gate 2 = `ruleProblems` from
  `packages/api/dist/`; its home-made schema checker (`KEYWORDS`, which refuses `if`/`then`) and its copies of rules
  that `ruleProblems` covers are removed; passes asset bytes; a `visualGate` hook in the run phase; **runs bundle code
  only in a sandbox by default**: the runner image (`Dockerfile.runner`) or `--runner-url`; `--unsafe-local` starts the
  in-process runner with `RUNNER_ISOLATION=unsafe-none` and local `python3`, printing a warning; prints each reference's
  slowest time per language against its limit, the offline preview of the TL rule); `packages/api/src/content-rules.ts`
  (the existing visual rules (lines 58–68, 127–131, 183) → new `content-visual-rules.ts`; the MCQ-image rule and
  `MCQ_IMAGES_PASS` (lines 36–41, 160–162) → new `content-media-refs.ts`; new stub `content-text.ts`; `ruleProblems()`
  only calls them); `packages/api/src/content-bundle.ts` (`readBundle()` returns `assets: ReadonlyMap<string,
  Uint8Array>`; a ZIP with duplicate entry names, or names with C0/C1 control characters or U+202A–U+202E /
  U+2066–U+2069, is refused as `BundleRefused` `invalid`); `packages/console/src/components/BulkUpload.tsx`
  `GATE_WORDS` (`language`, `visual`, `media`, `time-limit`, `mutation`); new
  `packages/api/src/testing/sample-hashes.json` (golden `contentHash` of all 61 samples at `5539435`).
- Tests: `content-kit.test.ts` (same verdict on every sample); `content-rules.test.ts` unchanged results after the
  move; `content-bundle.test.ts` (assets map, `__MACOSX` skipped, duplicate/control/bidi names refused, "hash
  unchanged": every sample's hash equals the golden file); a validator run without Docker, `--runner-url` or
  `--unsafe-local` refuses to run code and names the flags.
- Checks: `npm run check`, `build:clients`, `budget`; `npm run build && node scripts/content-validate.mjs content/samples
  --no-run` all PASS.
- Done when: offline and online share one gate-1/gate-2 code path, and bundle code never runs unsandboxed unless asked.

**P06 · Content roles, two-step sign-in, legacy writes** (migration `0076`; VS6, VS8, VS16, VF33, VF35)
- Design: F4 §3.7 "Changed routes", §3.8, amendments F4-A1, F4-A2, F4-A3, F4-A19.
- Files: `packages/api/src/staff-auth.ts` (`content:read|edit|review|publish|delete|export`; roles `content_editor`,
  `content_reviewer` per F4 §3.8; person-only: review, publish, delete, export; `UNTIL_VERIFIED`: publish, delete,
  export; `can()` refuses publish/review/delete/export to a user `Actor` without `totpEnabled` → 403
  `two_factor_required`, message "Turn on two-step sign-in in Account settings to publish"); `Actor.totpEnabled` from
  `staff_users.totp_enabled_at` in `packages/store/src/identity-store.ts` (session query, line ~322) and
  `server.ts` (staff guard, lines 458–462); `packages/store/migrations/0076_content_roles.sql` (§3);
  `packages/api/src/content-routes.ts` (upload → `content:edit`, publish → `content:publish`, history/report →
  `content:read`); legacy writes (VS6): `practice-routes.ts` `POST /practice-admin/problems` (line 547) and `PATCH
  /practice-admin/problems/:id` (572) → `content:edit`, and `content:publish` when the body sets `published`;
  `prep-routes.ts` `POST/PUT /practice-admin/tracks[/:id]` (971, 983) → `content:publish` (order and placement move
  the Plus line); `POST/PUT /practice-admin/lessons[/:id]` (1010, 1019) → `content:edit` (+ `content:publish` when
  `published` is set); `PUT /practice-admin/lessons/:id/quiz` (1041) → `content:edit`; `PUT /practice-admin/potd/:day`
  (1080) → `content:publish`; their GETs → `content:read`. API key role `content_editor`: upload, own upload reports,
  `/check`, draft saves only (routes added later check a `personOnly` flag, D31). Console: `App.tsx`, `Practice.tsx`,
  `PrepAdmin.tsx`, `BulkUpload.tsx` (`can("content:…")`; the `Gate` names "Needs two-step sign-in" when TOTP is
  missing), `Admin.tsx` (role picker + one-line descriptions). `packages/store/src/migrate.test.ts` → readdir form (§3);
  `migrate-0076.test.ts`.
- Behaviour: recruiters and author keys lose every Learn-content write; publishing needs TOTP (owner too: O33).
- Tests: `packages/api/src/content-roles.test.ts` (F4 §3.8 matrix for every role and key role; a recruiter and an
  author key get 403 on each legacy route above; a reviewer without TOTP is refused, with TOTP allowed; an API key
  gets 403 on publish); `prep.test.ts` POTD cases enrol TOTP for the owner; e2e owner fixture enrols TOTP so
  `content-upload.spec.ts` keeps publishing; `BulkUpload.test.tsx`, `Practice.test.tsx`.
- Checks: `npm run check`, `build:clients`, `budget`, `openapi`.
- Done when: only Owner and Content reviewer with two-step sign-in can publish, review, delete or export, and no
  Learn-content write remains on the shared exam permission.
- Review fixes (1 Dec 2026): `POST/PUT /practice-admin/contests` → `content:publish` (a running contest shows its
  problems, hidden ones included, as POTD does one), `GET` → `content:read`; a lesson's quiz asks only problems shown to
  learners (`PrepService.#quiz`), so an editor's draft quiz or a problem taken down shows nothing; two-step is per
  sign-in, not per account (`staff_sessions.two_step` in `0076`: a login with a code, or turning the factor on with the
  password; SSO sessions and sessions opened before are one step); `/auth/me` adds `twoStepOn` and `waitingOnEmail`;
  `0076` builds the index before the role tables' locks and refuses an invalid one (OPERATIONS.md "Before migration
  0076", with the timing).

**P16 · Content gate lane, heartbeats, intake caps** (VF12, VF23, VS15; LEARN-LAUNCH-PLAN §4d)
- Why: gates run in the learners' `practice` lane today; a waiting run is turned away after `JUDGE_DEFAULTS.waitMs`
  (60 s, `judge-queue.ts:33`), the worker then releases the item and restarts it from zero (`content-uploads.ts:267`),
  and a claim older than `STALE_MS` (5 min, line 57) is taken by another worker. A launch wave would livelock.
- Files: `packages/api/src/judge-queue.ts` (lane `content`: its own `concurrency` (`CONTENT_GATE_CONCURRENCY`),
  `waitMs` 30 min and `maxWaiting`, never refused with `JudgeBusy`, never ahead of `contest` or `practice`);
  `practice.ts` (`judgeRun` takes the lane); `content-uploads.ts` (worker: up to N items in flight, each claimed once;
  `RunnerUnavailable` → backoff and retry inside `#work`, not release-and-return; caps at intake: pending items per org
  ≤ 3,000, uploads per org per hour ≤ 60 → 429 `busy`); `packages/store/src/content-store.ts`
  (`touchClaim(orgId, claim, at)`); `content-gates.ts` (a `heartbeat()` callback called between gate steps); `main.ts`
  (`CONTENT_GATE_CONCURRENCY`, `CONTENT_RUNNER_URL`: content gates always on the own runner image, Python 3.11, never
  Judge0, D26); `docs/LEARN-LAUNCH-PLAN.md` §4e.
- Tests: `judge-queue.test.ts` (content waits while practice runs and never fails; never delays contest or practice);
  new `content-lane.test.ts` (two items in flight, no double claim; an item taking 12 fake minutes with heartbeats is
  never reclaimed; one silent for 5 minutes is; `RunnerUnavailable` retried; 429 at the pending cap).
- Done when: a 50-item DSA bundle on staging finishes in a measured time while learners' p95 is unchanged; numbers in
  LEARN-LAUNCH-PLAN §4e.

**P02b · Content format v1.1** (additive, no schema id change; VF2, VF13, VF18, VF29, VS2, VS19)
- Design: F1 §3.2 (+ F1-A1), F3 §3.2 (+ F3-A15, F3-A17), D20, D30.
- Format: F1 `translations` + `$defs/text` (+ `x-match`) for the **four Learn types**; manifest `languages`,
  `text_language`, `tracks[].translations` (project/system-design unchanged). F3 `$defs/media`, `media[]` (≤ 20) on the
  four types, MCQ `images[]` with `file` **or** `media`, `[[img:key]]`, `brief`; translation keys
  `media[]{key→match, alt, caption}`, `images[]{file|media→match, alt}`; the content hash folds each picture's source
  SHA-256 **only when the item has `media` or `images[].file`** (§2a; VF27). D20: `lesson.course` `dsa`,
  `expected_from`, manifest `tracks[].stages: [{title, modules: [titles]}]`; `reserved: boolean` on dsa-problem and
  mcq; manifest `tracks[].checkpoints[]: {id, title, after_module, minutes, pass_percent, sets: [[slug, …], …]}` (≥ 2
  sets: first + retake); `glossary: [{term, meaning}]` on dsa-problem, mcq, lesson (`meaning` in `$defs/text`);
  `hands_on[].tests[].group` (`samples|minimal|boundary|edge|random`). **Not here:** `visual.data.schema`
  `trace@1`/`frames@1` (frozen in P04 with the harness).
- Files: `docs/content/schema/*.json`, `scripts/content-schemas.mjs` → `packages/api/src/content/schemas.ts`;
  `packages/api/src/content/types.ts`; `packages/core/src/text-language.ts` (+ `index.ts`, `browser.ts`); new
  `packages/api/src/content-publish-rules.ts` called once from `ContentUploads.publish` (D30: `V11_PUBLISH_READY =
  {translations: false, traceVisuals: false, media: false, reserved: false}` → 409 `needs_platform` "this item has
  Hinglish / dry runs / pictures / a reserved flag; Learn cannot show it yet"; `PREMIUM_PROBLEMS_LOCKED = false` → a
  `tier: premium` dsa-problem, sql-problem or mcq is refused 409 `premium_unsupported` "premium problems are not locked
  yet: publish it as public, or wait for the problem lock (P40)"; a premium lesson placed inside the track's free
  modules, or a public lesson after them, refused 409 `placement_tier`); `content-gates.ts` (after tests are
  materialised: a test input or expected output over 1 MiB is an error "test x is 2.3 MiB; the runner takes at most
  1 MiB until P37"); `packages/api/src/testing/content-v11-fixtures.ts`.
- Tests: schema drift; v1.1 fixtures (bilingual MCQ, MCQ with picture options, `course: dsa` lesson, checkpoint
  manifest, glossary) pass gate 1; negatives fail (translation in the base language, `images[]` with both `file` and
  `media`, `stages` naming an unknown module, a checkpoint naming an unknown slug); `content-publish-rules.test.ts`
  (each refusal); `content-kit.test.ts` same verdicts; golden hashes unchanged.
- Checks: `npm run check`, `openapi`; validator `--no-run` on samples PASS.
- Done when: every v1.1 field is accepted by the upload and the validator, and nothing v1.1 can be published before
  its platform slice.

**P02c · Authoring docs and prompts** (docs only)
- Files: `docs/content/CONTENT-FORMAT.md` (§2a hash rule, §2b, §2d, new §2h "Two languages", new §2i "Pictures", §6,
  §7, §11 gate table with D16 names, §12 rows (premium problems refused until P40; reserved items wait for P44), §13
  limits: test files ≤ 1 MiB until P37, pictures ≤ 5 MB each and ≤ 18 MiB per bundle; checkpoints, reserved, glossary;
  the Java starter fold markers `// fold:start In` … `// fold:end` for P46), `docs/content/prompts/{_shared-rules,
  dsa-problem,sql-problem,mcq,lesson}.md` (simple English, then `translations["hi-Latn"]`; digits for numbers; links only
  to `LINK_HOSTS`; pictures only when words cannot do it, no words inside pictures; hands-on tests by group;
  `manifest.languages` both), `docs/content/INSTRUCTIONS.md` (checklists; the validator is sandboxed by default and
  `--unsafe-local` is acceptable only in a disposable container on your own bundle; "check, don't publish" before M2a
  and M2b), the L0 editorial shape (`### Seedha tareeka`, 800 words) in `docs/content/EDITORIAL-STYLE.md`.
- The trace authoring sections (CONTENT-FORMAT §4a, the dsa-problem prompt's trace part) land in P04.

**P03 · Language gates L1–L15, the L0 editorial rule, hands-on tests** (VF9, VF28, VF29, VS23, DSA-CP §16 #15)
- Design: F1 §3.3, §3.6, amendments F1-A1, F1-A2, F1-A3.
- Files: `packages/api/src/content-text.ts` (walker reads `$defs/text` from `CONTENT_SCHEMAS`; L1–L14 per F1 §3.3; L1
  for Learn types only, project/system-design report "not on Learn: language not required"; L1 for a slug whose
  published version had fewer languages: required = published version's languages ∪ manifest; a missing new language
  is a warning "Hinglish missing: add it in the next version" unless the base text changed by > 20% (shingle similarity
  < 0.8), then an error; new **L15**: every Markdown link in learner text, in every language, points to a host in
  `LINK_HOSTS` (`cppreference.com`, `en.cppreference.com`, `docs.oracle.com`, `docs.python.org`,
  `developer.mozilla.org`, `www.postgresql.org`, `cp-algorithms.com`; owner may extend, O35), else error "link to
  example.org is not on the allowed list"; `REQUIRED_TEXT_LANGUAGES = []`); `content-rules.ts` (`checkEditorial`
  accepts the L0 heading set and an 800-word target for `level: L0`; hands-on: ≥ 8 tests with ≥ 2 each of `samples`,
  `minimal`, `boundary`, `edge` and ≥ 1 hidden, naming the missing group, **a warning** until P07 sets
  `HANDS_ON_TESTS_REQUIRED = true`); `content-uploads.ts` (`#indexSite` indexes each language, L14);
  `testing/bilingual-fixtures.ts`.
- Tests: `content-text.test.ts` (each rule passing and failing; arrays matched by `id`/`group`/`name`/`file`/`key`/
  `option`/index; digits; Devanagari refused; copy detection; swapped `*.hg.md`; L15 with a made-up host; the
  later-version rule); `content-language.test.ts` (route: report `languages`; `manifest.languages` both + missing
  Hinglish fails; per-language duplicate); `content-rules.test.ts` (L0 editorial, hands-on groups); the validator on the
  bilingual fixture prints the same problems.
- Checks: `npm run check`; samples PASS (no sample has a link).
- Done when: a bilingual bundle passes, and a missing, cut-short, untranslated or number-changed translation, or a link
  to an unknown host, fails with the path named, online and offline.

**P04 · Traced dry runs and gate 12 `visual`** (VS1, VS13, VS27, VF10, VF22, VF34)
- Design: F2 §3.2.1–3.2.3, §3.3, §3.4, amendments F2-A1, A2, A8, A9, A10, A12.
- Format frozen here: `docs/content/schema/visual-trace.schema.json` (`trace@1`), `visual-frames.schema.json`
  (`frames@1`), `visual.data.schema` `if/then` in the four schemas. Layers in v1: `array`, `vars`, `stack`, `queue`,
  `map`, `grid`, `output`, `text` (S0–S3 need no others); `tree`, `graph`, `list` come additively in P47.
- Files: `packages/core/src/visual.ts` (`VisualDoc`; guard allow-lists every enum (`s`, `tone`, `t`, `dir`, layer),
  requires finite numbers, ids `^[a-z0-9-]{1,40}$`, refuses `__proto__`/`constructor`/`prototype` keys; lint;
  `stripVizMarkers`; `describeFrame`, kept out of brand so LearnWorkspace never statically imports the player),
  `visual-layout.ts`, both exported from `index.ts` and `browser.ts` (no node imports; the doc hash stays in the API);
  `docs/content/tools/viz_harness.py`; `scripts/content-schemas.mjs` (writes `packages/api/src/content/viz-harness.ts`,
  `--check`); `packages/api/src/content-visuals.ts` (program, nonce, layout, code lines per `code_sync` language, lint,
  doc hash, D7 `inputsHash`); `content-visual-rules.ts` (F2 §3.4 rows, plus: a `trace@1` visual or any visual with
  `code` referenced outside `editorial`/`sections[].body` → "visual x is a traced dry run of the solution: put
  [[visual:x]] in the editorial"; `input.stdin` that, trimmed, equals a hidden test's input or shares ≥ 80% of its
  tokens → "visual x: this stdin is a hidden test; trace a sample" (re-checked in `content-visuals.ts` after the tests
  are built); alt, caption and label without `[[`, `](`, URLs or backticks; `DRY_RUN_TRACE_REQUIRED = true`);
  `content-gates.ts` (gate 12 in `dsa()` after 4a, heartbeat between harness runs; authored visuals in `lesson()`);
  `testing/content-fixtures.ts` (`dsaItem`'s legacy `walk` visual becomes a `trace@1` spec with `// viz:` and `# viz:`
  markers in its cpp, java and python references; the fake runner answers the harness with a canned reply keyed by the
  nonce); `packages/e2e/tests/content-upload.spec.ts` (assertions for the traced fixture: until P20a the editorial
  shows the visual's alt, since `visualText()` (`content-publish.ts:63`) finds no `data.frames`);
  `content/samples/dsa/hostel-water-meter/` (markers in `reference.py`/`.cpp`/`.java`, trace spec, the whole item's
  Hinglish incl. captions); CONTENT-FORMAT §4a, `docs/content/prompts/dsa-problem.md` trace part.
- Tests: `packages/core/src/visual.test.ts` (guard: `__proto__`, `javascript:`, `root` ids, unknown enum, NaN),
  `visual-layout.test.ts`; `packages/api/src/viz-harness.runner.test.ts` (real `python3` through `@parikshaa/runner`
  `execute`: every v1 layer, big-stack thread, `sys.stdin.buffer`, `SystemExit`, ints > 2^53, 500-hit cap, every
  expression refusal); hash determinism by spawning `python3 -I` directly with `PYTHONHASHSEED=1`, then `=2` (the
  runner's env passes only PATH, HOME, TMPDIR, LANG); `*.runner.test.ts` run in their own vitest project in
  `packages/api` (`pool: 'forks'`, `singleFork: true`) inside `npm test`; `content-visuals.test.ts` (good trace →
  `built.visuals`; stdout differs; nondeterministic; hidden test refused; Java marker missing; sampling warning);
  `content-visual-rules.test.ts` (marker in `statement`, in `hints[0]` and in a sample explanation each refused; stdin
  equal to a hidden input refused).
- Checks: `npm run check` (alone); `npm run build && node scripts/content-validate.mjs content/samples` → all PASS,
  `hostel-water-meter` traced (11 frames); `content-upload.spec.ts` Chromium green with the traced fixture; web and
  console typecheck (core browser exports).
- Done when: a DSA dry run is produced by running the Python reference, is refused with the step and expression named
  when it cannot be trusted, can sit only where the editorial lock guards it, and authors can run the same harness
  offline in the sandbox.

**P05 · Picture checks without encoding** (VS2, VS17, VS30, VF19)
- Design: F3 §3.3 M1–M5, M7–M12, amendments F3-A1, F3-A10.
- Files: `packages/api/src/content-media-refs.ts` (`collectMedia`, markers per field and lock place; M7 (+ alt and
  caption with no `[[`, `](`, URL or backtick; a caption has no links); M8; M9; M11; **M12 an error**, using the
  manifest's `free_modules`; an option picture's alt (any language) containing correct, right, answer, sahi, galat or
  wrong → a warning the reviewer must clear; `![…](…)` refused), `content-media-inspect.ts` (signature sniff reusing
  `imageMimeOf` (`packages/store/src/question-media.ts`); header parse PNG `IHDR`/`acTL`, JPEG `SOFn`, WebP
  `VP8 `/`VP8L`/`VP8X`+`ANIM`, GIF frames; M1–M5; per bundle ≤ 300 pictures and ≤ 18 MiB of picture bytes),
  `content/samples/aptitude/apt-logical-next-figure/` (item with picture options + 5 small PNGs, both languages).
- Behaviour: gate 2 runs the picture rules; an item with pictures still fails at upload with "pictures are checked
  but not stored yet" until P18.
- Tests: `content-media-refs.test.ts` (malicious alt `see [here](https://x)` refused; option alt "Option C: the
  correct figure" warns; M12), `content-media-inspect.test.ts` (fixtures built in the test: SVG named `.png`, HTML
  with a PNG header, APNG, animated WebP and GIF, a 100 KB PNG declaring 20000 × 20000 refused in < 200 ms, 1:10
  aspect, truncated PNG, 19 MiB of pictures in one bundle).
- Checks: `npm run check`; validator on samples (the new sample PASS offline).
- Done when: authors get every picture problem offline, with the file named.

**P07 · Samples to v1.1** (content work; VF9)
- Files: `content/samples/**` (except the two items done in P04/P05), **one commit per folder**: Hinglish
  `translations` for the English Learn-typed items, English for the 2 Hinglish ones (41 Learn-typed samples; the 20
  project and system-design samples stay one-language under the L1 scope); the 10 language lessons' hands-on tasks get
  ≥ 8 grouped tests and `HANDS_ON_TESTS_REQUIRED = true` in `content-rules.ts`; last commit:
  `content/samples/manifest.json` `languages: ["en", "hi-Latn"]`.
- Checks: `node scripts/content-validate.mjs content/samples` PASS with both languages required; `content-kit.test.ts`.
- Done when: every Learn-typed sample is bilingual and the owner has read the review sample (O4).

**M1 · Authoring opens.** The content factory writes v1.1 bundles for `dsa-cp` (DSA-CP §15: the 10 sample chapters
first, then waves) and checks them offline in the sandbox: schema, rules, both languages, links, traced dry runs,
picture headers, `--mutate`, reference timings against limits. It may upload to check (content lane; drafts are
replaced on re-upload). Publishing v1.1 is refused by `V11_PUBLISH_READY` until M2a/M2b, test files stay ≤ 1 MiB until
P37, and drafts uploaded now are re-checked once ("Re-run checks") when `GATES_VERSION` reaches 3 before M2a.

### Phase B: seams, scale and test strength (lane J, API only, sequential)

**P08 · Pipeline seams: publish transaction, fail-closed reuse, lock seam** (VS4, VS5, VS17, VF6)
- Design: D6, D8, D9, D14, D19, D21; F4 §3.12 (+ F4-A4, F4-A5).
- Files: `packages/api/src/content-uploads.ts` (`readBundle()` + `intake(actor, {source, manifest, items, assets,
  fileName, bytes, base?})`; worker reuse path per D6); new `content-site.ts` (`SiteWriter`, `publishCurrent(actor,
  key, expect)`; **one item = one transaction**: a `withScope(practiceStaff(org))` executor `tx` passed through
  `PracticeStore.updateProblem/addProblem`, `PrepStore.saveLesson/setLessonQuiz`, `ContentStore.markPublished` (and,
  once they exist, `VisualStore.replaceFor` and `ContentMediaStore.replaceUses`); commit only after all succeed; track
  placement after commit); `ContentUploads.publish` (the Bulk upload tab's route) goes through `publishCurrent` and
  requires `expect {version, hash}` per item, which `BulkUpload.tsx` sends from the report; `content-publish-rules.ts`
  called from `publishCurrent`; new `content-locks.ts`, `content-view.ts` (D9; `practice.ts` `problem()`, `prep.ts`
  `lesson()`/`takeLessonQuiz()` call it); `content-gates.ts` (`GATES_VERSION = 1`, `inputsHash` per D6); new
  `packages/core/src/content-markers.ts` (today's marker-to-alt in `content-publish.ts` moves here; exported from
  `browser.ts`); new `packages/console/src/components/content-shared.tsx` (+ `BulkUpload.tsx` imports it); new
  `packages/e2e/tests/content-support.ts` with the `globalSetup` fixture org (D21); `content-upload.spec.ts` uses it.
- Behaviour changes (all others identical): a failed publish leaves the old version live; the Bulk upload publish route
  needs `expect`; the D6 fast path.
- Tests: every existing suite green; new `content-locks.test.ts` (solved, 3 failures, contest running, contest-only
  after the contest, Plus); `content-markers.test.ts` (escaping a malicious alt); `content-reuse.test.ts` (prose-only
  change → 0 runner calls and the report line; one case per non-text field: correct, base-language options, answer,
  tolerance, checker, limits, schema_sql, datasets, solver, sets, starters, test_plan, lesson code, hands_on, visual
  data → the fake runner is called; older `gatesVersion` → full run); `content-site.test.ts` (a failure injected after
  the problem row write leaves the row, its `published` flag and `content_items` unchanged); Bulk upload publish without
  `expect` → 400, with a stale one → 409 `changed`.
- Checks: `npm run check`, `build:clients`, `budget` (Bulk upload chunk ±0.2 KB), `openapi` (only the `expect` field
  differs); `content-upload.spec.ts` green.
- Done when: the seams are the only path, publishing is atomic per item, and reuse fails closed.

**P08b · Catalogue scale** (VF1, VS22)
- Why: every learner list loads every problem's full `question` (all test inputs and expected outputs) and editorial
  (`PROBLEM_COLUMNS`, `practice-store.ts:221`), and `problems()` stops at `LIMIT 2000` (line 500), which silently drops
  problems from lists, the duplicate index and SiteWriter's slug map.
- Files: `packages/store/src/practice-store.ts` (`problemSummaries(scope, {cursor, limit, includeChildren?,
  includeReserved?})` without `question`, `editorial`, `translations`: `question->>'kind'`, `question->'languages'`,
  difficulty, tags, position, published; keyset by `(position, id)`, no silent cap; `problemById(scope, id)`;
  `problemIdsBySlug(scope, slugs)`; `textIndexRows(scope, cursor)` reading `title || question->>'stem'` only); callers
  switched: `practice-routes.ts:362`, `practice.ts:369/619/690/758 (similarity → problemById)/812/853/882/918/954`,
  `prep-community.ts:165/188/278/328/409/667/720`, `content-uploads.ts:223 (#indexSite → textIndexRows)/373
  (#problemsBySlug → problemIdsBySlug + one max-position query)`. `problems()` stays for staff screens with explicit
  paging. Later slices never add `translations` to summary columns.
- Tests: a store test seeds 2,500 problems and pages through all of them; a route test: `GET /practice/:site/problems`
  stays under 200 KB for 1,000 problems each with 1 MB of tests; SiteWriter updates the 2,400th problem by slug.
- Checks: `npm run check`, `openapi` (no response shape change).
- Done when: no list loads tests or editorials and nothing is silently capped.

**P08c · Lesson-child lock** (migration `0077`; VS3; D23)
- Why: a Plus-locked lesson's quiz MCQs and hands-on tasks are published problems (`content-uploads.ts:384, 417`),
  served by `GET /practice/:site/problems/<lesson>-q1` to anyone, with the editorial after 3 failures.
- Files: `packages/store/migrations/0077_lesson_children.sql` (§3) + `migrate-0077.test.ts` (backfill);
  `practice-store.ts` (`parentLessonId` on rows and drafts); `content-site.ts` (writes it for children);
  `content-locks.ts`/`content-view.ts` (`lessonOpen` of the parent for this learner); `practice.ts` (`problem()`,
  `run`, `submit` → 403 `plus_required`), `sahayak.ts` (`#problem` same); `problemSummaries` leaves children out by
  default; POTD and contests refuse a child (422); `packages/e2e/tests/content-upload.spec.ts` (reaches children
  through the lesson).
- Tests: an anonymous user and a non-Plus learner get 403 on a locked lesson's quiz and hands-on problem (problem, run,
  submit, Sahayak); a Plus learner 200; children absent from the problem list.
- Done when: nothing of a locked lesson can be read or run through the problem routes.

**P37 · Large tests: runner limits, tests by hash, `learn-tests`** (migration `0078`; VF2, VF26, VS7, VS32; D25)
- Why: the runner refuses inputs and expected outputs over 1 MiB and at most 100 tests (`packages/runner/src/
  server.ts:24-28`), output is cut at 1 MiB (`execute.ts:123`), and every submit ships all test bytes. Typical CP inputs
  (n = 2·10^5 values up to 10^9) are ~2 MB, and ~5 MB of tests per DSA item in `practice_problems.question`,
  `content_items.built` and three kept versions would exceed the Supabase Pro disk.
- Files, runner: `server.ts` caps 16 MiB per input and expected output, request body cap kept; `execute.ts`
  `OUTPUT_CAP` for `fullOutput` 16 MiB (judging stays 1 MiB above the expected size); new test cache: `PUT
  /tests/:sha256` (verifies the hash, disk LRU in `RUNNER_TEST_CACHE_DIR`), `RunRequest.tests[i] = {id, input? |
  inputSha256?, expected? | expectedSha256?}`, 409 `unknown_test` → the API PUTs and retries; `judge0.ts` keeps sending
  bytes (Judge0 limits apply; a reason for the own runner, O26).
- Files, API/store: `0078_content_tests.sql`; new `packages/store/src/content-tests.ts`; tests over 64 KB go to the
  private bucket `learn-tests` (own `BlobStore`, `LEARN_TESTS_BUCKET`, never `learn-media`: hidden tests are secrets);
  `question.tests[i]` and `built.tests[i]` keep `{id, hidden, inputSha256, expectedSha256, inputBytes,
  expectedBytes}` plus inline bytes ≤ 64 KB; `testsOf(orgId, key, version)` in `content-site.ts` (P32 reads only this);
  `practice.ts` judge loads blobs through an LRU and hands hashes to the runner; every bucket read verifies
  `sha256(bytes) == sha` (mismatch → not used, "system error", alert log); `storage.ts` (`learnTestsStorageFromEnv`),
  `main.ts` refuses to boot when `NODE_ENV=production` and `learn-tests` is not set up; gate rule: the P02b 1 MiB error
  becomes 16 MiB per test and 256 MiB per item.
- Deploy precondition: O28 (key rotation) done before the staging deploy.
- Tests: `execute.test.ts` with a 4 MiB input and output; runner `tests-cache.test.ts` (hash verified, eviction); a
  judge test where a submit sends only hashes; a tampered `MemoryBlobs` object is not used; `storage.test.ts` boot
  refusal; `migrate-0078.test.ts`.
- Done when: an item with 2·10^5-number tests passes the gates and is judged, and a submit sends hashes, not bytes.

**P35g · Per-language time limits, TL gate, `expected_from`** (VF11; PROBLEM-STANDARD §4c, DSA-CP §16 #9–#11)
- Why: the projection keeps only the largest `limits.time_ms` (CONTENT-FORMAT §12), so a C++ O(n²) solution can pass
  under Python's limit; "hard" tests only bite with a limit per language.
- Files: new `packages/api/src/content-tl.ts` (pure, shared with the validator: C++ reference slowest ≤ 25% of its TL,
  Python ≤ 50%; every `expect: TLE` wrong solution TLEs in each language it is written in; the starter reads the
  largest input within 20%; `expected_from: "cpp"`: expected outputs from the C++ reference, Python must agree on every
  test within its produce limit and is exempt from its TL); `content-gates.ts` (uses it; `NOT_CHECKED.timeLimit`
  removed; `GATES_VERSION = 2`); `content-publish.ts` (`question.limits.timeMsByLanguage`);
  `packages/core/src/domain.ts` + `validate.ts`; `practice.ts` (`#run` uses the learner's language TL, `timeMs` fallback
  for old rows); `scripts/content-validate.mjs` (uses `content-tl.ts`); `packages/runner/src/execute.test.ts` (Java
  big-stack `Thread`, C++ `__gnu_pbds`, custom checker, C++ stack size).
- Tests: gate cases with fake timings; the judge uses the per-language TL; old published items unchanged.
- Checks: `npm run check`, `openapi`; validator on samples. Learn's display is P35u.

**P36 · Mutation gate on the server** (gate 10)
- Files: new `packages/api/src/content-mutate.ts` (Python AST mutants: arithmetic, comparison, off-by-one, boundary,
  constant; ≤ 40 per item; stop at the first kill per mutant; equivalent mutants marked by the reviewer), gate 10 in
  `content-gates.ts` on the content lane with heartbeats, threshold per level (O14), `NOT_CHECKED.mutation` removed,
  the validator's `--mutate` uses the module, **`GATES_VERSION = 3`** (the launch value).
- Tests: killed and surviving mutants; threshold per level; validator parity.
- Done when: weak tests fail the gate online and offline, and `GATES_VERSION` is final before M2a.

### Phase C: text and dry runs to publish (store chain beside lane J, then the pipeline chain)

**P09 · Text-language storage** (migration `0079`; VF16)
- Design: F1 §3.4 (+ F1-A4, F1-A7).
- Files: `0079_text_languages.sql` (F1 §3.4, with the backfill taken from the **published** item: join
  `content_upload_items` on `(org_id, namespace, slug, hash = c.published_hash)`; `languages` on both tables backfilled
  as `ARRAY[COALESCE(item->>'text_language','en')] || ARRAY(SELECT jsonb_object_keys(item->'translations'))`);
  `practice-store.ts` (`PracticeProblem`, `ProblemDraft`: `textLanguage`, `translations`, strict zod overlay
  `ProblemText`; never in `problemSummaries`), `prep-store.ts` (`LessonText`, `TrackText`, `ModuleText`; `saveLesson`,
  `saveTrack` carry them through a reorder), `content-store.ts` (`languages`).
- Tests: `migrate-0079.test.ts` on a 0078 database with a published Hinglish item, an English item, and one published
  at v1 with a v2 draft in another language (CHECKs: unknown key, base-language key, size);
  `practice-store.test.ts`, `prep-store.test.ts`, `content-store.test.ts` (round trip; a learner scope cannot read an
  unpublished row's translations).
- Done when: both languages can be stored next to the rows Learn reads.

**P10 · History, lifecycle, approvals, `managed_by_content`** (migration `0080`; VF7, VF8, VS6, VS29)
- Design: F4 §3.4 parts 1–5, §3.5 (+ F4-A1, A7, A9, A10).
- Files: `0080_content_manager.sql` (`content_items_guard()` with `SET search_path = ''` and `public.`-qualified
  names; the second `content_versions` backfill for rows where `(published_version, published_hash) IS DISTINCT FROM
  (version, hash)`: `item` from `content_upload_items` (`hash = c.published_hash`, latest `checked_at`), `built` NULL,
  `first_published_at = c.published_at`; the `content_versions` guard refusing `item := NULL` without a done
  `content.purge` approval); `content-store.ts` (`catalog`, `counts`, `managed`, `detail`, `versions`/`version`, `#keep`
  writing `content_versions` + filter columns + `gates_version` + `base_version/base_hash` refusal + recheck refresh;
  `markPublished(tx)` sets `live`; `setLive`, `retire`, `restore`, `discardDraft`, `traces`, `review`, approvals,
  `purge`); `practice-store.ts`, `prep-store.ts` (`setPublished`, `redactProblem`, `redactLesson`);
  `practice-routes.ts`/`prep-routes.ts`: **409 `managed_by_content`** on `PATCH /practice-admin/problems/:id`, `PUT
  /practice-admin/lessons/:id` and `PUT …/quiz` for ids `ContentStore.managed` owns.
- Tests: `migrate-0080.test.ts` (a 0079 database with "published v1 + draft v2" gets two `content_versions` rows and
  `discardDraft` restores v1; guard trigger refusals; RLS 0 rows for another org and a learner); the existing
  `search_path` test passes unchanged; `content-roles.test.ts` adds the 409 case.
- Done when: every upload writes history, Bulk upload behaves as before (e2e green), and managed ids cannot be edited
  around the content pipeline.

**P12 · Visual storage** (migration `0081`)
- Design: F2 §3.5 (+ F2-A1, F2-A3).
- Files: `0081_content_visuals.sql` (`locked_with IN ('editorial','lesson')`), new `packages/store/src/visual-store.ts`
  (`replaceFor(tx, orgId, owner, visuals[], at)`, `listFor`, `one`, `setHidden`) + `index.ts`.
- Tests: `visual-store.test.ts` (upsert and delete stale keys inside the caller's transaction; learner and other org
  read 0; hide/show; FK cascade), `migrate-0081.test.ts`.

**P13 · Picture encoder in a child process** (VS14, VF31)
- Design: F3 §3.3 M6 (+ F3-A8, F3-A15).
- Files: `packages/api/package.json` + `package-lock.json` (`sharp`, pinned); new `content-media-encode.ts`
  (`normaliseImage()` sends bytes to a child) and `content-media-worker.ts` (built to `dist/`; started through `/bin/sh
  -c 'ulimit -v 786432 -t 15; exec node …'` with an **empty `env`**, bytes in on stdin and out on stdout, SIGKILL on
  timeout; inside: `limitInputPixels 24e6`, `failOn: "error"`, `sequentialRead`, WebP lossless from PNG/GIF and q82
  from JPEG, a 1600 px and an 800 px rendition, metadata stripped, orientation applied, alpha on white;
  `MediaRefused` codes); one encode at a time per org; per bundle ≤ 600 megapixels in total; `Dockerfile` only if
  needed.
- Tests: `content-media-encode.runner.test.ts` (fixtures made with `sharp` in the test; EXIF GPS gone; same input →
  same bytes; output > 600 KB refused, > 200 KB warned; the child sees no `DATABASE_URL`, server secret, Supabase key
  or runner token; a hung decode is killed).
- Checks: `npm run check`; `docker build .` and a smoke encode inside `node:26-alpine`.

**P14 · Shared renderer: Markdown embeds, tables, `Figure`** (VF5, VF3, VF31)
- Design: D10, D11; F3 §3.8 (+ F3-A15).
- Files: `packages/brand/src/markdown.tsx` (`embeds` callbacks only, no new imports; GFM tables in a labelled,
  focusable overflow wrapper), new `figure.tsx` + `figure.css` (width/height from the API, `srcset` 800w/1600w with
  `sizes`, lazy, `--sunk` skeleton, paper mat, enlarge `Dialog`, dashed error box with "Try again" via `onRetry`),
  `tokens.css` (`--figure-mat`), `packages/brand/package.json` exports `./figure`, `./figure.css`;
  `packages/web/src/styles.css` (table rules; `index-*.css` 19 → 20, §4b).
- Tests: `packages/web/src/components/Markdown.test.tsx` (tables; figure and inline picture via callbacks; no `embeds`
  → markers stay text; `![x](https://…)` stays text; a lone `|` line stays a paragraph; axe both themes; the built
  web entry imports no `figure-*` chunk); `Figure.test.tsx`.
- Checks: `npm run check`, `build:clients`, `budget`, `lint:css`. Needs P01's look.

**P15 · Dry-run player** (VF20, VF21, VS27, VF4, VF34)
- Design: F2 §3.7.1 (+ F2-A6, F2-A7).
- Files: `packages/brand/src/dryrun.tsx`, `dryrun.css`, `dryrun-fixtures.ts` (incl. a 400-element fixture),
  `packages/brand/package.json` exports `./dryrun`, `./dryrun.css` and `peerDependencies` `@parikshaa/core` (types,
  guard, `describeFrame` from `@parikshaa/core/browser`); `packages/console/src/components/dryrun.test.tsx`.
- Behaviour: elements memoized by id (`React.memo`, shallow state equality); only changed elements transition, at most
  24 per step, the rest snap; above 150 elements, or when `navigator.hardwareConcurrency <= 4 && (navigator.deviceMemory
  ?? 4) <= 2`, the reduced-motion path; hatched fills cross-fade; wobble paths computed once per doc; swipe only on the
  caption strip and off when the stage overflows horizontally; the figure's keydown ignores targets that are a button,
  input, select or `[role=slider]`; `roledescription` comes through `words`; `.dry-cap` has `lang` of its caption's
  language; DOM ids from `useId()` + index, doc strings only as text and `aria-label`; reflow at 320 px.
- Tests: F2 §5 "Player" row (keys, autoplay stops, live region silent while playing, reduced motion, EN/HG fallback,
  table view, DOM guard fallback, axe both themes) + one case per behaviour above (a Space on the Play button acts
  once; swipe on an overflowing stage scrolls and does not step; `__proto__` ids render text only).
- Checks: `npm run check`, `build:clients`, `budget`, `lint:css`. Needs P01's look.

**P19 · Publish both languages**
- Design: F1 §3.5.
- Files: `content-text.ts` (`localizeItem`, `textOf`), `content-publish.ts` (projections gain `textLanguage`,
  `translations`, `glossary`; `projectionProblems` per language; every caller of `project()` updated),
  `content-site.ts` (writes problem, lesson, quiz/hands-on children, track and module translations from the manifest,
  in the publish transaction), upload report `languages`; `V11_PUBLISH_READY.translations = true`.
- Tests: `content-publish.test.ts` (F1 §5: code tabs identical, dry-run notes translated, MCQ `fill()` in both, sample
  explanations by `samples-<n>`, overlay never holds key or hidden data); `content-language.test.ts` (a bilingual
  upload publishes overlays; a translation-only v2 makes no runner call, D6).
- Checks: `npm run check`, `openapi`.

**P20a · Publish visuals; marker fallback by default** (VS1, VS4, VF17)
- Design: F2 §3.5 "Projection", D8, D19 (+ F2-A1, A3, A13).
- Files: `content-publish.ts` (keep `[[visual:id]]` for built visuals, legacy → alt + Markdown table;
  `stripVizMarkers` in code tabs and hands-on; lesson markers; `visuals` on projections with `lockedWith` from
  `lockedWithOf`: `editorial` for every DSA visual, `lesson` for lessons); `content-site.ts` (`visuals.replaceFor(tx)`
  inside the publish transaction); `content-view.ts` applies `withMarkerAlt(md, {visuals, media}, lang)` to every
  Markdown field it returns **unless** the request has `embeds=1` (a zod boolean query on the problem, lesson and quiz
  routes in `practice-routes.ts`/`prep-routes.ts`; only Learn v2's `data.tsx` sends it, P25a), so the old practice
  pages, Sahayak, library, quiz explanations, console previews and search snippets never see a raw marker;
  `V11_PUBLISH_READY.traceVisuals = true`.
- Tests: `content-visuals.test.ts` publish cases (rows written in the transaction; a failing `replaceFor` leaves the
  previous version live; markers kept; code markers stripped; a re-publish without a visual deletes its row;
  `validateQuestion` passes); route test: without `embeds`, no response body matches `/\[\[(visual|img):/`.
- Checks: `npm run check`, `openapi`.

**P21 · Learner API: reading language**
- Design: F1 §3.7 (+ F1-A8).
- Files: `content-view.ts` (localize first), `practice.ts`, `prep.ts`, `practice-routes.ts`, `prep-routes.ts`
  (`textLang` zod enum on problem, lesson, problems, tracks; body on quiz; `textLanguage`, `textLanguages` out; 400 on
  anything else), `packages/web/src/practice/client.ts` types.
- Tests: `content-language.test.ts` route cases (every lock, incl. the lesson-child lock and hidden tests, holds in
  both languages; no param = base; fallback when one language).
- Checks: `npm run check`, `openapi`.

**P22 · Learner API: visuals** (VS15)
- Design: F2 §3.6 (+ F2-A4, F2-A5).
- Files: `content-view.ts` (`visuals` listed only when the lock is open), `practice.ts`, `prep.ts` (`visual()`),
  `practice-routes.ts` (`GET /practice/:site/problems/:problem/visuals/:visual?contest=`), `prep-routes.ts` (`GET
  /practice/:site/lessons/:lesson/visuals/:visual`); a per-IP `RateLimiter` (120/min) and an LRU keyed by `(org, owner,
  key, hash)` on both doc routes.
- Tests: `content-visuals.test.ts` route matrix (unsolved 403 `editorial_locked` and no `visuals` entry; after solve
  200; after 3 failures 200; contest running 403; contest-only after the contest 200; hidden 404; ETag 304;
  `Cache-Control: private`; lesson Plus 403; 429 past the limit).
- Checks: `npm run check`, `openapi`.

**M2a · Text and dry runs publishable.** A bundle with both languages and traced dry runs publishes, the learner API
serves each part behind its lock, and `GATES_VERSION = 3`. **DSA, SQL, MCQ and lesson content without pictures may be
published from here.**

### Phase C': pictures

**P11 · Picture storage and the `learn-media` bucket** (migration `0082`; VS2, VS3, VS7, VS12, VS24, VS32)
- Design: F3 §3.4, §3.11, D1, D2 (+ F3-A1, A2, A4, A7, A11, A14).
- Files: `0082_content_media.sql` (§3; `content_media_open(wanted)` = `m.sha256 = wanted AND m.blocked_at IS NULL AND
  EXISTS (use with u.locked_with = 'statement' AND u.problem_id IS NOT NULL AND p.parent_lesson_id IS NULL AND
  p.published AND u.tier = 'public' AND u.hidden_at IS NULL)`; `SET search_path`; `REVOKE EXECUTE … FROM PUBLIC` and,
  in a DO block, from `anon`, `authenticated`, `service_role` when they exist); new `packages/store/src/content-media.ts`
  (`ContentMediaStore`: F3 §3.4 methods with `replaceUses(tx, …)`, plus `rename`, `retire`, `block(approvalId)`
  (writes the blocklist), `blockedSource(orgId, sourceSha)`; sweep rule D2) + `index.ts`; `content-store.ts` (`#keep`
  writes `content_versions.media`; `finishItem` calls `setItemMedia`); `packages/store/src/blobs.ts` (`BlobStore.list`);
  `packages/api/src/storage.ts` (`learnMediaStorageFromEnv`, `LEARN_MEDIA_BUCKET`, private only; every read verifies
  `sha256(bytes)` against the key); `main.ts` (refuses to boot in production without `learn-media`; inline bytes only
  in dev/CI), `assemble.ts` (`learnMedia` separate from `blobs`).
- Deploy precondition: O28 (key rotation) done before the staging deploy.
- Tests: `content-media.test.ts` (reuse by source hash + pipeline; object vs inline CHECK; release bookkeeping;
  `open()` only published + public + statement + non-child problem + not hidden + not blocked; a lesson picture is
  never open; RLS; delete refused while used; sweep after 30 days and never a picture a draft or published version
  holds); `migrate-0082.test.ts` (extends the 0056/0058 checks: `anon`, `authenticated`, `service_role` have no
  EXECUTE on either function); `storage.test.ts` (boot refusal; a tampered object is refused).
- Done when: staging boot creates `learn-media` private (refuses a public one) and production refuses to start without it.

**P18 · Picture intake, encoded in the worker phase** (VS12, VS14, VF19, VF27)
- Design: F3 §3.3 "intake pipeline" (+ F3-A7, A8, A17).
- Files: `content-uploads.ts` (intake: `collectMedia` → header checks M1–M5 → hash the source → M10 (a `media: <sha>`
  that is blocked or retired is refused) → **M2b** (a source sha in `content_media_blocklist` is refused "this picture
  was taken down") → `content_upload_items.media`; the item stays `pending` until the worker phase has encoded its new
  pictures through `normaliseImage` with heartbeats, put them in the bucket and inserted the `content_media` rows →
  `built.media` and `content_items.media`); `content-bundle.ts` (`contentHash` folds source hashes only when the item
  has pictures); `content-media-refs.ts` (`MCQ_IMAGES_PASS` and its rule deleted); `content-routes.ts` (upload detail
  `media` per item).
- Tests: `content-pictures.test.ts` (ZIP with pictures → report media; a changed picture under the same JSON changes
  the hash; M10; M2b; one bad picture fails only its item; a 60-picture ZIP returns 201 in < 2 s and the report fills
  in later); `content-bundle.test.ts` (line 150 becomes "an MCQ with pictures passes"; golden hashes unchanged).
- Checks: `npm run check`, `openapi`.

**P20b · Publish pictures** (VS4)
- Design: F3 §3.5 "Projection", "Publish" (+ F3-A3).
- Files: `content-publish.ts` (`media` on projections with `lockedWith`; a lesson's children take the lesson's tier and
  the `lesson` lock; MCQ `images[]` fill `question.images` by sha), `content-site.ts` (`media.replaceUses(tx)` for the
  row and its children inside the publish transaction); `V11_PUBLISH_READY.media = true`.
- Tests: `content-pictures.test.ts` publish cases (uses written in the transaction; a failure injected into
  `replaceUses` leaves the problem row, its `published` flag and the old use rows unchanged; a re-publish without a
  picture deletes its use; `validateQuestion` passes).

**P23 · Learner API: pictures and serving** (VS2, VS7, VS9, VS10, VS11, VS15, VS28, VF30)
- Design: F3 §3.5 "Learner views", §3.6 (+ F3-A1, A4, A5, A6, A9, A13).
- Files: new `packages/api/src/content-media-routes.ts`:
  - **Open** `GET /api/learn-media/<sha>[-800].webp` through `content_media_open`: any query string → 404; headers
    `Cache-Control: public, max-age=3600`, `Vercel-CDN-Cache-Control: max-age=86400, stale-while-revalidate=600`,
    `ETag` + 304, cache tag `Vercel-Cache-Tag: lm-<sha>` (header name confirmed on staging), `x-content-type-options:
    nosniff`, `content-security-policy: default-src 'none'; sandbox`, `cross-origin-resource-policy: same-origin`,
    `content-disposition: inline`.
  - **Signed** `GET /api/learn-media/s/<sha>[-800].webp?e&u&s` (HMAC over `learn-media|<sha>|<e>|<u>`, `u` = learner or
    session id): `Cache-Control: private, max-age=<e − now>`, `CDN-Cache-Control: no-store`,
    `Vercel-CDN-Cache-Control: no-store`.
  - Every refusal: one 404 with `no-store` and both CDN `no-store` headers.
  - The 64 MB LRU holds bytes only; the open/signature check and `blocked_at` run on every request (a decision cache of
    at most 30 s is allowed, flushed by hide, block, unpublish and free-module changes); bytes are verified against the
    sha after a bucket read, before the LRU (mismatch → 404 and an alert log).
  - Rate limits: signed requests per `u` 600/min; unsigned cache misses per IP 3,000/min; a 304 is not counted.
- Also: new `media-url.ts` (signer) and `media-purge.ts` (purge by tag through Vercel's API with `VERCEL_PURGE_TOKEN`
  (O34), audited `practice.media_purged`, alert on failure; called here on a re-publish that drops a use, and by
  P27/P28/P33); `server.ts`; `vercel-output.ts` (one route for the open path with rewrite caching on; the signed path
  falls to the generic uncached `/api` rule); `bank-routes.ts` `GET /api/media/:sha256` (adds the CSP sandbox, CORP and
  `content-disposition` headers, a per-IP limit, and falls back to `content_media_open`); `content-view.ts` (`media` per
  the amended lock table: statement pictures of public problems open; **lesson pictures always signed**, minted after
  `#locked`; editorial pictures only when the editorial is in the same response; premium never until P40; alt and
  caption in the served language); staff thumbnails signed 1 h (`content-routes.ts`).
- Tests: `content-media-routes.test.ts` (headers; 404 on a query string on the open path; tampered blob → 404;
  fetch, hide the use, fetch again → 404 although the bytes are in the LRU; 61 learners from one IP each fetch 50
  signed pictures without a refusal; 429 past the limits), `media-url.test.ts`, `vercel-output.test.ts` (only the open
  path has caching on); `content-pictures.test.ts` route matrix (statement open; editorial picture absent until
  solved, then signed; lesson picture signed and absent while locked; after changing `freeModules` and after a track
  reorder, a locked lesson's picture is 404 on the open route and gets no URL; a lesson child's picture is never open;
  hidden use gone; `textLang=hi-Latn` Hinglish alt).
- Checks: `npm run check`, `openapi`; on staging: an open picture is `x-vercel-cache: HIT` on the second fetch, a
  signed one never is, and a tag purge empties it.

**M2b · Pictures publishable.** A bundle with pictures publishes and each picture is served behind its lock.

### Phase E: Learn (lane W, sequential on `packages/web/src/learn/*`)

**P24 · Reading-language switch** (VF37, VF21)
- Design: F1 §3.8 (+ F1-A5).
- Files: `packages/web/src/learn/text.ts` (`useTextLang`, `parikshaa.learn.text` in try/catch), `context.tsx`, new
  `TextLang.tsx`, `data.tsx` (`textLang` in query keys, `keepPreviousData`), `LearnLesson.tsx`, `LearnWorkspace.tsx`,
  `LearnSql.tsx`, `LearnAptitude.tsx`, `LearnSheet.tsx`, `LearnProblems.tsx`, `fake-api.tsx`.
- Behaviour: the "This is in English only for now" line shows only when the learner chose Hinglish explicitly, or once
  per session as a dismissible note; one-language items show a quiet "English" pill.
- Tests: `TextLang.test.tsx` + the screens' tests (default per UI language, remembered, cleared on UI-language change,
  storage that throws, hidden with one language, the fallback rules above, `lang` attribute, aptitude choice kept,
  axe 0 in both content languages); e2e `learn-bilingual.spec.ts`, `accessibility-learn.spec.ts` (new, 390 and 320 px);
  baselines in `packages/e2e/visual/learn.visual.ts`.
- Checks: `npm run check`, `build:clients`, `budget` (§4b raises), `lint:css`. Needs P01 yes.

**P25a · Dry runs on Learn** (VF4, VF20)
- Design: F2 §3.7.2 (+ F2-A6, F2-A7).
- Files: new `packages/web/src/learn/visuals.tsx` (`RichText` → `embeds.visual`; `LazyVisual` with alt first, the
  player chunk and the doc fetched near the viewport, kit `Loading`/`Failed`), `data.tsx` (`useVisual`; sends
  `embeds=1`), `LearnWorkspace.tsx` (`Editorial()`; code language follows the Code pane), `LearnLesson.tsx`,
  `fake-api.tsx`; budgets `dryrun-*.js` 9, `dryrun-*.css` 2, `visuals-*.js` (§4b).
- Tests: `visuals.test.tsx` + screen tests (locked editorial → no request; hidden → alt only; failed fetch → `Failed`);
  a vite-manifest test that `LearnWorkspace-*` has no static import of `dryrun-*`; e2e `learn-dryrun.spec.ts` (F2 §5
  E2E row, 0 visual bytes before the editorial opens, 390 and 320 px no overflow; **gating** perf: CDP CPU throttle 6×
  on the 400-element fixture, autoplay 10 steps, no long animation frame over 100 ms, median step under 50 ms);
  baselines (player first/last frame, table view).
- Checks: `npm run check`, `build:clients`, `budget`, `lint:css`.

**P25b · Pictures on Learn** (VF31)
- Design: F3 §3.8 (+ F3-A15).
- Files: `visuals.tsx` (`embeds.media` renders `Figure` with `srcset`), `LearnAptitude.tsx` (stem figures, picture
  options, explanation), `choice.tsx` (picture options named by letter + alt), `LearnSql.tsx`, `LearnPotd.tsx`,
  `LearnLesson.tsx`, `packages/web/src/practice/PracticeApp.tsx` and `PrepPages.tsx` (pass `media`), `fake-api.tsx`;
  budgets `figure-*.js`, `figure-*.css`.
- Tests: screen tests (signed URL expired → "Try again" refetches the item); e2e `content-pictures.spec.ts` (Learn
  part); baselines (figure on the mat in dark).

**P35u · Time limit of the chosen language** — `LearnWorkspace.tsx` shows the TL of the language in the Code pane
(`question.limits.timeMsByLanguage`, fallback `timeMs`); test + budget line.

**M3 · Learn shows everything:** both languages, the animated dry run, every picture, every lock.

### Phase F: console (lane C, sequential: `Content*.tsx`, `content-manager*.ts`)

**P17 · Content list and item page, read only** (VS16, VS31, VF3)
- Design: F4 §3.6, §3.7 read routes, §3.11 (+ F4-A3, A8, A11).
- Files: new `packages/api/src/content-manager.ts` (`list`, `summary`, `detail`, `versions`, `preview`, `activity`),
  new `content-manager-routes.ts` (`GET /practice-admin/content/items` (+ `/summary`), `content:read`; `GET
  /items/:ns/:slug` and `/versions/:v` person-only (keys 403), sampled audit `practice.content_viewed` (1 in 20);
  `/versions`, `/preview` `content:read`; `/activity` person-only, returning only `action`, `at`, actor name and
  `version`/`hash` for `content:%` targets), `server.ts`, `assemble.ts`; console `App.tsx` (lazy nav "Content"), new
  `content-api.ts`, `components/content-kit.tsx` (`Toolbar`, `Pager`, `Gate`), `Content.tsx` (Items, Bulk upload tab
  mounting `BulkUpload`), `ContentItem.tsx` (Overview, Preview read-only showing alt text), `Home.tsx` (audit words
  from a map); `bundle-budget.json` (§4b).
- Tests: `content-manager-routes.test.ts` (reads; 403 per role; a key gets 403 on detail, version and activity; 404
  other org; cursor), `Content.test.tsx`, `ContentItem.test.tsx`, `content-kit.test.tsx` (axe on every state, both
  themes); e2e `accessibility-content.spec.ts` (new).
- Checks: `npm run check`, `build:clients`, `budget` (console `index-*.js` unchanged), `openapi`.
- Done when: staff find every uploaded and hand-made item with every filter, in all five states, also at 390 px.

**P26 · Review previews: languages and visuals**
- Design: F1 §3.9, F2 §3.7.3.
- Files: `content-shared.tsx` `GateReport` (EN/HG pills, dashed "HG missing", filter "Missing a language"; "Preview
  visuals (N)"), new `VisualPreview.tsx` + `.css` (lazy `Drawer`: player with width/caption/code `Seg`s, contact sheet
  with both captions, trace report, code-sync table), `content-manager-routes.ts` (`GET …/items/:ns/:slug/visuals?
  version=`, person-only (draft docs carry solution code), 409 `version_changed`), `ContentItem.tsx` Overview,
  `content-api.ts`, budgets.
- Tests: `BulkUpload.test.tsx`, `VisualPreview.test.tsx`, `ContentItem.test.tsx` (axe each), route test; e2e
  `content-review.spec.ts` (upload → preview 11 frames + code-sync rows → publish).
- Done when: a reviewer reads every frame and caption in both languages before Publish. Picture thumbnails come in P28.

**P27 · Lifecycle actions and hide/show visuals** (VS9, VS18, VF21)
- Design: F4 §3.9, §3.11, D4 (+ F4-A6, F4-A16).
- Files: `content-manager.ts`, `content-manager-routes.ts` (unpublish, republish, retire, restore with traces and
  `in_use`; `PATCH /practice-admin/content/visuals/:id`), `prep.ts` (track, sheet, Aaj, plan skip items a learner cannot
  read), console `Practice.tsx`, `PrepAdmin.tsx` ("Managed in Content · Open"), `Home.tsx` (every F2/F3/F4 audit word),
  `content-kit.tsx` `ReasonDialog`, `ContentItem.tsx`; unpublish and retire call `media-purge.ts` for the item's open
  pictures.
- Tests: service, route and Learn tests per F4-S4; hide → learner gets alt only, show needs `content:publish`; for every
  id-keyed write another org's staff get 404 and the row is unchanged; e2e `content-manager.spec.ts` (unpublish →
  learner 404 with their submission still listed); new `content-keyboard.spec.ts` (a dialog completed by keyboard
  only, focus returns to the list).

**P28 · Picture library, thumbnails, hide picture uses** (VS9, VS15, VS18)
- Design: F3 §3.7, §3.9 (+ F3-A16), F4-S9 as replaced by D1.
- Files: `content-media-routes.ts` admin part (`POST /practice-admin/content/media` `content:edit`, 30/min per user,
  one encode at a time per org, encoded through the child process; `GET /media`, `GET /media/:sha` `content:read`;
  `PATCH /media/uses/:id` hide (`content:edit` + reason) / show (`content:publish`), calling `media-purge.ts` on hide;
  `PATCH /media/:sha {name?, retired?}`; `DELETE /media/:sha` unused only); `GateReport` "Pictures (n)" with 64 px
  signed thumbnails and alt per language; new `MediaLibrary.tsx` + `.css` (Content → Media), `MediaPicker`,
  `MediaFields`; `content-api.ts`; budgets.
- Tests: routes (permissions, 409 `in_use`, 413, 422 codes, 429, other org 404), `MediaLibrary.test.tsx` (states,
  filters, multi-upload, copy reference, hide with reason, delete disabled when used); e2e `content-pictures.spec.ts`
  console part.

**P29a · Editor: routes and JSON editor in both languages** (VF25, VS15)
- Design: F4 §3.7 write routes, §3.11 editor (+ F4-A15).
- Files: `content-manager.ts`, routes (`POST /check` ≤ 4 MiB, 30/min per user and a per-org cap; `POST /items`; `PUT`
  and `DELETE …/draft` with `expect`), new `ContentEditor.tsx` (JSON editor for every type; language `Seg` English |
  Hinglish editing `translations["hi-Latn"]` with the base marked; L-warnings under fields; Check; Save draft with
  progress; dirty guard), budget `ContentEditor-*.js`.
- Tests: concurrent edit 409 `changed`; slug/type fixed; a text-only edit makes no runner call; 429; editor tests + axe;
  e2e edit → gates → publish.
- Done when: staff can add, update and discard any item from the admin panel.

**P29b · Editor: Form for MCQ and lesson, pictures** — Form editors for `mcq` and `lesson` (common fields, options,
sections, hands-on tests by group), `images`/`media` via `MediaPicker`/`MediaFields`; new `scripts/content-templates.mjs`
→ `packages/api/src/content/templates.ts` (`--check`). Tests: Form ↔ JSON sync, a Check problem mapped to its field, axe.

**P29c · Editor: Form for DSA and SQL, Duplicate** — Form editors for `dsa-problem` (statement, limits, tests plan,
solutions, visuals spec as JSON) and `sql-problem`; Duplicate (new slug, version 1). Tests as P29b.

**P30 · Publish from Content, review rule, versions, rollback** (VS17)
- Design: F4 §3.10, §3.12 (+ F4-A4, F4-A5).
- Files: `content-site.ts`/`content-manager.ts` (`publishCurrent` applies the review rule (premium and sampled public
  need approval; `SELF_PUBLISH_ALLOWED`; `REVIEW_FULL_TRACKS`), `checks_outdated` (`gates_version < GATES_VERSION`) and
  the retired check to **every** publish path; an approval is tied to `{version, hash}`), new `content-diff.ts`,
  `content-store.ts` (prune `built` to current + published + two before), `ContentItem.tsx` (Versions + Compare).
- Tests: review rule cases; an unreviewed premium lesson through the Bulk upload route → 409 `review_needed`; rollback
  reuses `built` or reruns; diff tests; pruning; e2e rollback.

**P31 · Bulk actions and export** (VS15, VS16, VF21)
- Files: `POST /bulk` (publish actions need `expect` per item), `POST /export` (`content:export`: person with TOTP; ≤ 600
  items; response ≤ 50 MiB, streamed; 5 an hour per user; audited `practice.content_exported` with the keys),
  `content-kit.tsx` `useSelection` + `BulkBar`.
- Tests: mixed results; bulk publish without `expect` refused; export → re-upload skipped (same hash); a key gets 403
  on export; 600 cap; size cap; axe; `content-keyboard.spec.ts` extended (Space and Shift+Arrow select rows, run a bulk
  action, focus returns).

**P32 · Tests tab** (VF26, VF29, VS16) — `GET …/tests` person-only, read through `testsOf` (inline or blob; 2 KB
previews, sizes; 410 pruned); coverage per group against the level minimum (L0 15 … L4 50) and PROBLEM-STANDARD §4a
groups (samples, minimal, boundary, edge, random_small, random_large, anti, output_edge), largest input/output; also
hands-on tests by group and SQL dataset coverage. Done when the owner sees `hostel-water-meter`'s 28 tests by group
and an item whose `random_large` tests are in the blob store shows their sizes and previews.

**P33 · Two-person removal and picture block** (VS12, VS18, VS29)
- Design: F4 §3.4 part 4, §3.9 (+ F4-A6, A7, A18), F3-A7.
- Files: approvals routes and tab, `FourEyes` in `content-kit.tsx`, purge tombstone; `decideApproval` does `SELECT …
  FOR UPDATE` on the approval in the same transaction as the purge or block, reads the target from the stored row,
  re-checks that the item is still retired and in this org, and sets `done_at` in that transaction; an approver needs
  TOTP and an account older than 7 days, and the card shows "this account was created by the requester" when
  `created_by_id` says so; `media.block` sets `blocked_at`, writes `content_media_blocklist (source_sha256)`, hides all
  uses and calls `media-purge.ts`; a purge empties `content_versions.media` of the item and trashes objects nothing
  else uses.
- Tests: same person 403; expiry; trigger; another org's approval 404; a blocked picture answers 404 on every path
  (open, signed, `/api/media`); M10 refuses it by `media`; re-uploading the same file is refused (M2b); e2e two-person
  purge.

**P34 · Visual authoring loop** (F2-S7, optional before launch) — `POST /practice-admin/content/visuals/check`
(`content:edit`, one per org, 409 `busy`, ≤ 2 MB) + "Visual spec" editor and "Rebuild from code" in `VisualPreview`.

**M4 · Admin panel complete:** find, view, edit both languages, add, publish, unpublish, retire, roll back, review,
bulk, export, tests, pictures, approvals; every write audited.

### Phase H: launch content support

**P38 · Curriculum track structure** (migration `0083`; VS20) — `content-site.ts` `#place` reads manifest
`tracks[].stages` and `free_modules`; `prep-store.ts`; `prep.ts` (`#locked` uses the track's `free_modules` when set;
the track view groups modules by stage); `prep-routes.ts` (setting `free_modules` needs `org:manage`, the same as the
Plus settings `PATCH`; audited `practice.track_free_modules` with before and after; flushes the picture decision
cache); `LearnSheet.tsx` (stage headings, both languages); `PrepAdmin.tsx`. Tests: role test (a reviewer cannot change
`free_modules`), lock moves with it. Done when the `dsa-cp` manifest shows 13 stages and 60 modules with the owner's
free-module choice.

**P44 · Reserved pool and checkpoints** (migration `0084`; DSA-CP §8, §16 #7) — `content-site.ts` writes `reserved`
and the manifest's `checkpoints[]` into `prep_checkpoints`; reserved problems are left out of `problemSummaries`,
search, Ctrl+K, the sitemap, POTD and contests, and readable only inside a running checkpoint attempt (P45) or by
staff; `V11_PUBLISH_READY.reserved = true`. Tests: a reserved problem is 404 for a learner outside an attempt and in
no list.

**P45 · Timed checkpoint** (migration `0085`; DSA-CP §8, §16 #4) — routes `POST
/practice/:site/checkpoints/:id/start` (picks the next unused set: first, then retake), `GET
/practice/:site/checkpoint-attempts/:id`, submit through the normal judge with the attempt id; the server owns
`ends_at` and refuses late submits; new `packages/web/src/learn/LearnCheckpoint.tsx` (+ `.css`; timer, problem list,
result, the repair suggestion: 2–3 chapters picked from the tags of wrong answers); no scoreboard. Tests: timer
enforced on the server; a retake gets the other set; axe; budgets.

**P46 · Java starter fold and Hinglish glossary** (DSA-CP §16 #16, #18) — the code editor in `LearnWorkspace.tsx`
folds `// fold:start` … `// fold:end` regions by default (the Java `In` class); the statement gets a "Shabdkosh" toggle
listing `glossary[]` terms with meanings in the reading language (`question.glossary` from P19). Tests: fold state
kept; glossary in both languages; axe; budget.

**P39 · Report a mistake** (migration `0086`) — "Report a mistake" in the ⋯ menu of the workspace, lesson and aptitude
card (`POST /practice/:site/problems/:problem/report`, lesson equivalent; kinds: wrong answer, wrong test, typo,
translation, dry run, picture, other; 10 a day per learner); staff list and state in Content (filter "Reported", item
tab "Reports"; `content:read`/`content:edit`; another org's report 404).

**P40 · Premium lock for problems** (migration `0087`, only if O15 is yes; VF32) — `tier` written at publish and
backfilled from the published item; `content-view.ts` premium lock before every other lock (statement summary only, no
Run/Submit, visuals and pictures not listed); `PREMIUM_PROBLEMS_LOCKED = true`; Learn dashed locked card
(DESIGN-SYSTEM §3); lists show the lock. Lock-matrix tests; `migrate-0087.test.ts` with a premium item published
before the migration.

**P41 · Picture cleanup** (VS26) — hourly `sweepContentMedia()` beside `sweepMedia()` in `assemble.ts`/`main.ts`;
`emptyTrash` deletes an object only after re-checking inside a transaction that no `content_media` row has that
`object_key`; `npm run media-reconcile -w @parikshaa/api` (dry run by default); `media-move-cli.ts` for content
pictures; `docs/OPERATIONS.md` takedown runbook (hide → purge tag → new version → block/delete); `docs/STAGING.md`.
Tests: sweep vs a re-encode of the same source between sweep and `emptyTrash`.

**P42 · Full sweep and docs** — `accessibility-learn.spec.ts` and `accessibility-content.spec.ts` complete (1440/390/320,
both themes, en/hg), all baselines approved in CI, Firefox/WebKit where specs run; `CONTENT-FORMAT.md` §12 rows marked
built, `ADMIN-PANEL.md` §3.2 status, `DESIGN-SYSTEM.md` §8; tracker ✅ per row with what is still missing.

**P43 · Launch rules on** (owner yes) — `REQUIRED_TEXT_LANGUAGES = ["en", "hi-Latn"]` (with the D18 rule for later
versions of existing items), prompts say "required". Done when every sample passes with the rules on, a one-language
new upload fails with F1's message, and a typo fix to a one-language item published earlier passes with a warning.

**Later (each its own plan row when started):** **P47** tree, graph and list layers (needed before S5/S6 content,
W2/W3); F1-S11 (Sahayak's rung 1 in the reading language, revision cards, POTD and plan titles, Ctrl+K in both,
bilingual starter packs); F2-S8 (traced Python lesson code, one-frame statement visuals without code, `table`/
`timeline`/`mermaid` renderers, CN/OS scene layer, predict mode, PNG/PDF export); F3-S10 rest (service-worker cache,
AVIF, R2, per-language pictures, perceptual-hash takedown matching); re-encoding exam uploads through the encoder
(exam product, not this plan); variant sets 2..n gates; interactor problems (§16 #2), stress mode (#3, W2 blocker),
mock interviewer (#5), virtual/team contests (W5).

---

## 6. Parallel work in git worktrees

### 6.1 Groups

Each group starts when its "after" slices are merged into `claude/learn-v2`. Inside a group the slices touch
different source files (apart from §6.2); arrows are chains that stay sequential.

| Group | After | Run side by side | Why they do not collide |
|---|---|---|---|
| **G0** | – | P00 · P00b · P01 | docs; CI workflows; mock |
| **GA1** | P00 | P02a | validator, rule modules, bundle (alone: it moves code others build on) |
| **GA2** | P02a | P06 · P16 | P06 = auth, roles migration, content-routes, legacy routes, console permission checks; P16 = judge queue, worker loop, content-store `touchClaim`, main.ts env (registry) |
| **GA3** | P06, P16 | P02b, then P02c · P03 | P02b = schemas, types, core text-language, publish-rules, one gate line; P02c = docs only; P03 = `content-text.ts`, `checkEditorial`/hands-on rule, `#indexSite` |
| **GA4** | P03 | P04 · P05 · P13 (after P05) | P04 = core `visual*.ts`, harness, `content-visuals.ts`, `content-visual-rules.ts`, `content-gates.ts`, fake runner, one sample; P05 = `content-media-refs.ts`, `content-media-inspect.ts`, one sample; P13 = encoder files + `packages/api/package.json` |
| **GA5** | P04, P05 | P07 → **M1** | samples only |
| **GB** | M1 | lane J: P08 → P08b → P08c → P37 → P35g → P36; beside: P14, P15 (brand; after P01 look), P12 (after P08), P13 | lane J owns `content-uploads.ts`, `content-site.ts`, `content-gates.ts`, `practice.ts`, `practice-store.ts`, runner; P12 is a new store file + migration; P14/P15 are brand files |
| **GC** | P08c | P09 → P10 → P11, beside lane J (from P37 on), P12, P14, P15, P17 (after P10) | store chain shares `content-store.ts`; lane J from P37 touches runner, `content-tests.ts`, `content-gates.ts`, `content-publish.ts` (P35g) and `practice.ts` judge, not the store files P09/P10 change |
| **GD** | P10, P35g | P19 → P20a → P21 → P22 → (M2a with P36) → P18 → P20b → P23 | pipeline chain shares `content-publish.ts`, `content-site.ts`, `content-view.ts`, learner routes |
| **GE** | P21 | lane W: P24 → P25a (after P22, P14, P15) → P25b (after P23) → P35u | `packages/web` only |
| **GF** | P10 | lane C: P17 → P26 (after P22, P15) → P27 → P28 (after P23) → P29a → P29b → P29c → P30 → P31 → P32 (after P37) → P33 → P34 | `packages/console` + `content-manager*.ts` + `content-media-routes.ts` admin part; P27 also `prep.ts` skip rule |
| **GH** | P27, P23 | P38 → P44 → P45 (after P35u); P46 (after P35u); P39 (after P33, P38) → P40; P41 (after P33) | P38/P44 = migrations, `prep-store.ts`, `content-site.ts` `#place`, `prep-routes.ts`, `LearnSheet.tsx`, `PrepAdmin.tsx` (lane C is past P27 and stays in `Content*`); P45/P46 = Learn screens after lane W |
| — | all | P42 → P43 | sequential |

Critical path to "authors start" (M1): P00 → P02a → {P06, P16} → P02b → P03 → {P04, P05} → P07. To "DSA content
publishable" (M2a): M1 → P08 → P08b → P08c → P37 → P35g → P36, and P08c → P09 → P10 → P19 → P20a → P21 → P22.

### 6.2 Files more than one parallel slice touches (integrator-owned)

These are registries: a slice may **append one entry**; the integrator merges them and re-runs the generators.

- `docs/openapi.json`: never hand-merged; after each merge the integrator runs `npm run openapi` and commits.
- `packages/api/src/content/schemas.ts`, `packages/api/src/content/viz-harness.ts`,
  `packages/api/src/content/templates.ts` (generated: re-run the generator after a merge).
- `bundle-budget.json`, `packages/brand/package.json` `exports`, `packages/store/src/index.ts`,
  `packages/core/src/index.ts` and `browser.ts`, `packages/api/src/server.ts` (route registration),
  `packages/api/src/assemble.ts` and `main.ts` (wiring and env), `packages/console/src/components/Home.tsx` audit-word
  map, `package-lock.json`.
- `content/samples/manifest.json`, `docs/content/CONTENT-FORMAT.md` (P02c, P04 and later rows).
- `packages/store/src/migrate.test.ts` (after P06 it no longer lists files; each migration has its own
  `migrate-<nnnn>.test.ts`).
- `docs/PREP-TRACKER.md`, `docs/LEARN-HANDOFF.md`, `docs/HANDOFF.md`: written by the integrator from each slice's
  notes, so parallel sessions never edit them.

### 6.3 Mechanics

- One worktree and branch per slice: `git worktree add ../wt-p04 -b claude/learn-v2-p04 origin/claude/learn-v2`. The
  autosave hooks then push to `autosave/claude/learn-v2-p04`; a resumed session restores from there (CLAUDE.md).
- Merge into `claude/learn-v2` in the group's order, rebase the rest, never force-push the shared branch.
- **`npm run check` must not run in two worktrees at once on one machine** (handoff: `RLIMIT_NPROC` and timing
  tests): `flock /tmp/parikshaa-check.lock npm run check`, or one cloud session per worktree. The same for validator
  runs and Playwright. Real-runner tests (`*.runner.test.ts`) run in a single-fork vitest project.
- A migration's number is fixed by §3; a slice never renumbers.
- This track runs beside Learn v2's own remaining slices (LEARN-HANDOFF §5, "K2-9"); where both touch
  `LearnWorkspace.tsx`, `LearnLesson.tsx` or `LearnAptitude.tsx`, they go one after the other.

---

## 7. Milestones

| | When | What becomes possible |
|---|---|---|
| **M1** authoring opens | P02c, P03–P05, P07, P16 | Factory writes and checks v1.1 bundles offline in a sandbox; uploads for checking on the content lane; owner approves the 10 sample chapters (DSA-CP §15) before waves |
| **M2a** text and dry runs publishable | P22, P36 | DSA/SQL/MCQ/lesson content without pictures can be published; API serves both languages and dry runs behind locks; gates at their launch strength |
| **M2b** pictures publishable | P23 | Content with pictures can be published; pictures served behind their locks |
| **M3** Learn complete | P25b | Learners read both languages, step through dry runs, see pictures |
| **M4** admin complete | P33 | Staff manage everything from Content, with review, history, rollback and 4-eyes |
| **M5** launch candidate | P35u, P38, P41, P42, P43, P44–P46 + §8 | Curriculum structure, checkpoints and glossary live; rules on; launch readiness green |

---

## 8. Launch readiness (what else must be true before a public launch)

| # | Area | Must be true | Needs the owner? | Where / how |
|---|---|---|---|---|
| R1 | **Production runner capacity** | Judge queue out of the API process (`judge_jobs`, `FOR UPDATE SKIP LOCKED`) so 2+ API processes run; runner workers sized for the expected daily learners (LEARN-LAUNCH-PLAN §4e: 2,000/day ≈ 1 `c7i.xlarge` + 1 backup); content gates on their own runner (P16, D26); runner test cache (P37); compile cache; Run/Submit limits; load test (a 10,000-learner day + a 2,000 contest) with verdict p95 < 5 s | **Yes**: machines and monthly cost; Judge0 or own runner (the own runner is needed for tests by hash) | LEARN-LAUNCH-PLAN §4d slices 1–8 (outside this plan); staging VPS has 2 vCPU |
| R2 | **Production environment** | Production VM(s) (AWS Mumbai), Supabase production project on **Pro with PITR**, Vercel production project, domain + DNS, `learn-media` and `learn-tests` buckets private (the API refuses to boot without them, P11/P37), `TRUST_PROXY` checked | **Yes**: accounts, plan, DNS | DEPLOY-AWS.md, STAGING.md, SUPABASE.md |
| R3 | **Security review** | Lock matrix tests green (editorial, Plus, lesson children, contest, hidden tests, visuals, pictures, premium) in both languages; RLS on every new table (0076–0087) proven; roles matrix and **2FA for publish/review/delete/export (built in P06)**; ZIP hardening, sandboxed decode (P13) and sandboxed validator (P02a) reviewed; signed-URL HMAC; CSP `img-src 'self'` unchanged; `npm audit` clean; a `claude-security` scan of the diff; **Supabase `sb_secret` keys rotated before the P11/P37 staging deploy (O28)**, and later a Storage key scoped to the two buckets; external penetration test of learner + upload routes | **Yes**: key rotation; pen-test vendor and cost | SECURITY.md; tracker "Supabase + Vercel par shift (F0)" item 1a |
| R4 | **Backups and restore** | Postgres PITR on; bucket objects are not covered by PITR: nightly copy of `learn-media` and `learn-tests` to a second location; weekly content export (P31) to private storage; a restore drill on staging (DB + buckets) done and timed, incl. the `audit_log_target_idx` build time (VF35) | **Yes**: second storage location | OPERATIONS.md (new section) |
| R5 | **Monitoring and alerts** | Error tracking (Sentry DSNs); uptime checks on Learn pages, `/health`, one open picture; judge queue length and verdict p95 alarm (> 5 s); content items stuck in `checking` (no heartbeat 5 min); sha mismatch and CDN purge failure alerts (P23, P37); DB size, bucket egress, CDN hit ratio; sweep counts; alert contacts; incident runbook | **Yes**: alert contacts, accounts | LEARN-LAUNCH-PLAN §4d #7 |
| R6 | **Payments, if anything is premium** | Razorpay **live** keys + KYC, webhook URL, `PARIKSHAA_SUPPLIER_*` for GST invoices, prices and passes, refund policy page; per-track `free_modules` (P38); P40 only if premium problems are sold | **Yes**: Razorpay, GST details, prices, free-vs-Plus cut (DSA-CP §19 Q3) | tracker §6 "Plus aur payment" |
| R7 | **Legal pages** | Terms, privacy policy (DPDP Act 2023, incl. learners under 18 and parental consent), refund and cancellation, contact + grievance officer, content and copyright policy with a takedown contact (P33, P41), community guidelines; linked from Learn's footer and signup | **Yes**: lawyer, grievance officer | `docs/legal/` has only DPA and SLA |
| R8 | **Launch content** | Launch v1 published in both languages: **S0–S3, 68 chapters, 920 questions (L0 597 · L1 297 · L2 26) + 78 checkpoint-pool questions = 998** (DSA-CP §15; an S4 module would need a DSA launch scope ≥ 1,060), traced dry runs where the chapter has an algorithm, tests at the level minimums, TL and mutation gates passed, timed checkpoints (P45) on the reserved pool (P44); review rule met (premium 100%, public 1 in 10, the `dsa-cp` trunk in full); originality statement | **Yes**: sample approval, reviewers and hours, factory spend limit, launch cut | tracker "Learn v2: samples ki manzoori, reviewers", "content factory ki haan" |
| R9 | **Email and notifications** | Production SMTP/SES; VAPID keys if push reminders are on | **Yes** | tracker rows (SMTP, push keys) |
| R10 | **Learn v2 switch** | `learn_v2` on by default with a one-step rollback; old practice pages show alt text for markers (P20a default) | **Yes**: the go date | `packages/web/src/learn/flag.ts` |
| R11 | **Performance and accessibility** | Every budget green; Learn on a 4G phone: lesson and workspace usable < 3 s (800 px pictures, P13/P14); player gating perf test at 6× throttle (P25a); axe 0 serious/critical on every Learn and Content screen in both themes and both content languages, 320 px reflow (P42) | No | `bundle-budget.json`, e2e sweeps |
| R12 | **Operations** | Takedown runbook incl. CDN purge (P41), content rollback (P30), deploy rollback, on-call owner, support channel, status page | **Yes**: on call, support contact | OPERATIONS.md |
| R13 | **CI and merging** | GitHub Actions minutes for the split e2e jobs and the nightly content run (P00b), Copilot quota check, merge rule (owner merges, or Claude after green CI + review) | **Yes** | tracker "GitHub Actions band", ROADMAP-END-TO-END §2a |
| R14 | **AI tutor** (if Sahayak is on at launch) | `ANTHROPIC_API_KEY` in production, eval baseline run, monthly spend limit | **Yes**: key and budget | tracker "Sahayak evals ka paid run" |

---

## 9. Owner items (decisions and actions only the owner can give)

Recommendations in brackets. Each goes into "Ruka hua kaam" in P00; the slice it blocks is named.

**Format and content rules (before M1 if possible):**
- O1 Both English and Hinglish required for every new upload of a Learn type; samples translated before launch
  [yes; P43, P07].
- O2 English is the base language, Hinglish the translation [yes; P02b].
- O3 Hindi UI shows Hinglish content and captions; no Devanagari content for now [yes; P24].
- O4 Second-language review: premium both read in full, public 1 in 10 per language [yes; P30].
- O5 Code identical in both languages; numbers always as digits [yes; P03].
- O6 No words inside pictures; words go in the translated caption [yes; P05].
- O7 Starter packs stay English with a quiet "English" pill until re-authored [yes; P24].
- O8 Traced dry runs required for every DSA upload from P04, and only in the editorial [yes; P04].
- O9 Line markers required in C++, Java and Python references; optional in C and JavaScript [yes; P04].
- O10 Dry-run look: the mock's paper grid, sketch boxes, Kalam labels inside the drawing only, brand tokens [yes; P01].
- O11 Frames: aim 5–12, hard max 20, evenly spread sampling [yes].
- O12 Pictures: private Supabase bucket `learn-media` now, R2 later; SVG and animations refused; lesson, editorial,
  premium and draft pictures only by signed link (6–12 h); open pictures cached 1 h in browsers and 1 day at the CDN,
  purged by tag on takedown; unused pictures deleted after 30 days; limits 5 MB in per picture, ≤ 300 pictures and
  ≤ 18 MiB of pictures per bundle (more through Content → Media), 1600 px + 800 px out, ≤ 600 KB out; 20 per item;
  only the team's own drawings and reviewed AI images [all yes].
- O13 Curriculum (DSA-CP §19): launch cut **S0–S3 = 920 + 78 pool = 998** [yes]; free modules S0–S4 or the whole
  trunk; `lesson.course: dsa`; editorial explanations in C++/Java; L3/L4 expected outputs from the C++ reference
  (`expected_from`); CP bank; naming Codeforces/ICPC in learner text [P02b, P38].
- O14 Mutation gate: required for every level at ≥ 95% (equivalent mutants marked by the reviewer) or only L2+ [all
  levels; P36]; TL gate strictness as PROBLEM-STANDARD §4c [yes; P35g].
- O15 Premium problems at launch? [no for launch v1: `PREMIUM_PROBLEMS_LOCKED` stays false, premium problems are
  refused at publish, P40 not built].
- O35 Link allow-list `LINK_HOSTS` (cppreference, Oracle docs, Python docs, MDN, PostgreSQL docs, cp-algorithms) [yes;
  P03].
- O36 Hands-on tasks need ≥ 8 tests by group [yes; P03, P07].
- O37 Checkpoints with a reserved pool and timer (P44, P45), Java `In` fold and Hinglish glossary (P46) before launch, as
  DSA-CP §16 says [yes].

**Admin and security:**
- O16 Who publishes: Owner and Content reviewer only, both with two-step sign-in; Author and Content editor edit;
  recruiters and API keys lose every Learn-content write; move anyone who publishes today as Author to Content reviewer
  [yes; P06].
- O17 Self-publish allowed while the owner works alone (`SELF_PUBLISH_ALLOWED`) [yes for now; P30].
- O18 Review rule enforced in code (premium 100%, public sample, first bundle, the `dsa-cp` trunk read in full) and the
  visual preview opened before approval [yes; P30].
- O19 Hide by an editor, show again by a reviewer (D4) [yes; P27, P28].
- O20 Purge as a tombstone, slug never reused, approval expires in 7 days; approver with TOTP and an account older
  than 7 days [yes; P33].
- O21 History: every version's JSON kept, `built` for the last three published [yes; P30].
- O22 Console edits allowed for all fields [all fields with gates; P29a–c]; search title + slug + topic [yes; P17];
  hand-made items listed as "Not versioned" [yes; P17].
- O39 The factory's cloud sessions may run the validator with `--unsafe-local` only in disposable containers on their
  own bundles; reviewers use the sandbox [yes; P02a].

**Actions only the owner can take:**
- O23 Look at the mock and say yes (P01) — blocks P14, P15, P24–P26.
- O24 Approve the 10 sample chapters before mass generation and the content factory spend limit.
- O25 Name the reviewers and their hours.
- O26 Production machines and monthly runner cost; Judge0 or own runner (R1; tests by hash need the own runner).
- O27 Supabase Pro + PITR, production project, AWS/Vercel/DNS, second backup location (R2, R4).
- O28 **Rotate the leaked Supabase secret keys now** (`docs/SUPABASE.md:37-40`): blocks the staging deploy of P11 and
  P37; pen-test vendor (R3).
- O29 Razorpay live + KYC, GST supplier details, prices, free-vs-Plus cut (R6).
- O30 Lawyer for terms, privacy (DPDP, minors), refund, copyright/takedown; grievance officer (R7).
- O31 SMTP/SES production access, VAPID keys, `ANTHROPIC_API_KEY` + AI budget (R9, R14).
- O32 Copilot quota, merge rule (R13); alert contacts and on-call (R5, R12); Learn v2 go date (R10).
- O33 Turn on two-step sign-in (TOTP) on the owner account and every Content reviewer account — blocks publishing
  after P06.
- O34 A Vercel token for purge-by-tag (`VERCEL_PURGE_TOKEN` in the production environment), or accept up to a day of
  CDN lag on picture takedowns (P23).
- O38 GitHub Actions minutes for the split e2e jobs and the nightly content run (P00b).

---

## 10. Risks of the plan itself

| Risk | What we do |
|---|---|
| Format work is large and everything waits on it | Split into P02a (code path, no format change), P02b (format), P02c (docs); trace schemas freeze with the harness (P04) |
| Authors publish v1.1 content before Learn can show it | `V11_PUBLISH_READY` refuses it (D30); publish is a TOTP reviewer's action (P06) |
| Parallel worktrees step on each other | §6.2 registries owned by the integrator, fixed migration numbers, one test file per slice, per-migration test files, serialised `npm run check` |
| Runner time for gates (harness, TL, mutation) | Content lane with its own runner, heartbeats and retries (P16); D6/D7 reuse; mutation capped at 40 mutants with stop-at-first-kill; gates final before M2a, so no mass re-gating |
| CI timeouts as specs grow | Split e2e jobs, one shared fixture org, Chromium-only content specs (P00b, P08) |
| Bundle budgets fail on new chunks | §4b names every line and its slice; new console code only in lazy chunks |
| Two languages double review time | O4; L-gates catch missing/cut/untranslated/number changes; reviewers read meaning only |
| `sharp` native dependency and decoder CVEs | Child process with empty env and rlimits (P13); Docker build and in-image encode in P13's checks |
| Vercel caching behaves differently than assumed | Verified on staging in P23 (HIT on open, never on signed, purge works) before relying on it; else Caddy cache or R2 + CDN |
| Leaked Supabase key exposes the new buckets | Rotation is a precondition for the P11/P37 staging deploy; bytes verified by hash on every read |
| Learn screens are also changed by Learn v2's own slices | §6.3 last rule: serialise on the shared screen files |

---

## 11. Review notes

The security and feasibility review (29 Nov 2026) raised 69 items: VS1–VS32 (security, in the order given) and
VF1–VF37 (feasibility). **None was rejected outright.** Six were applied in a changed form; the reason is below. The
rest were applied as written.

### 11.1 Applied in a changed form

| Item | What changed, and why |
|---|---|
| VS2 (lesson pictures) | The review proposed open URLs for lesson pictures when Plus is off for the site. Lesson pictures are instead **always signed** (D24): `content_media_open()` no longer knows about lessons at all, so a later Plus switch, a `freeModules` change or a reorder can never expose them, and one rule is simpler to test. Cost: lesson pictures are not CDN-cached |
| VS24 (function owner) | The review asked for `ALTER FUNCTION … OWNER TO parikshaa_owner`. No such role exists in the repo's migrations; functions stay owned by the migrating role, and the explicit `REVOKE EXECUTE` from `PUBLIC`, `anon`, `authenticated` and `service_role` plus the migrate test are applied as asked |
| VS28 (`/api/media`) | The headers (CSP sandbox, CORP, content-disposition) and a rate limit are applied in P23. Re-encoding **exam** uploads through `normaliseImage` is not in this plan: exam pictures belong to the exam product (Hire/exams, paused), and changing stored exam bytes needs its own decision; it is listed under "Later" |
| VS29 (approver rules) | TOTP and a 7-day account age for approvers, `staff_users.created_by_id`, and the `content_versions` guard are applied. Refusing an approver "created by the requester" is not: today the owner creates every staff account, so that rule would make every owner-requested purge impossible. The approval card shows the fact instead, and it is audited |
| VS30 (answer words in option alt) | Applied as a **warning the reviewer must clear**, not an error: words such as "right" (right angle, right side) are common in honest alt text, and an error would block valid items |
| VF24 (build order) | Adopted with three changes: P07 stays before M1 (the factory needs bilingual samples to copy); P09/P10 run beside lane J instead of after it (they touch different files, and this shortens the path to M2a); picture thumbnails in the review report move from P26 to P28, so P26 does not wait for P23 |

### 11.2 Where every item landed

| Item | Landed in |
|---|---|
| VS1 traced dry run outside the editorial | D8; P04 (gate rule + tests); P12 (`locked_with` CHECK); P20a; P22 route test; F2-A1 |
| VS2 lesson pictures vs the Plus line | D24; P02b (`placement_tier`); P05 (M12 error); P11; P23; F3-A1 (changed form, 11.1) |
| VS3 lesson children readable | D23; P08c (`0077`); P11 (open function); P20b; P23; F3-A2 |
| VS4 publish not atomic | D19; P08 (transaction seam); P12, P11 (`tx`); P20a, P20b tests; F2-A3, F3-A3 |
| VS5 fast path fails open | D6; P08 (`content-reuse.test.ts`); F4-A4 |
| VS6 legacy writes on the exam permission | D3, D5; P06 (routes); P10 (409 `managed_by_content`); F4-A1 |
| VS7 leaked Supabase key | O28 precondition for P11/P37; sha verification in P11, P23, P37; R3; F3-A4 |
| VS8 2FA for publishers | D32; P06; R3; O33; F4-A2 |
| VS9 CDN keeps taken-down pictures | D27; P23 (headers, `media-purge.ts`); P27, P28, P33 (purge calls); O34; F3-A5 |
| VS10 signed answers on a cached route | D27; P23 (separate path, CDN no-store, query-string 404); F3-A5 |
| VS11 LRU skips the checks | D27; P23; F3-A6 |
| VS12 takedown can be undone | D2; P11 (blocklist, `question_media_by_hash`); P18 (M10, M2b); P33; F3-A7, F4-A18 |
| VS13 stdin copies a hidden test | P04; F2-A2 |
| VS14 decoder in the API process | D28; P13 (child process); P18 (worker phase); F3-A8 |
| VS15 no limits on new routes | P16 (pending caps); P22, P23, P28, P29a, P31 (limits); F2-A5, F3-A9, F4-A15 |
| VS16 keys can download the bank | D31; P06 (`content:export`); P17, P26, P31, P32 (person-only); F4-A3 |
| VS17 publish paths bypass review | D14; P08 (`expect`); P30 (review rule on every path); P31; F4-A5 |
| VS18 cross-org and approval races | P27, P28, P33, P39 tests; P33 `FOR UPDATE`; F4-A6 |
| VS19 premium problems published free | D30; P02b (`PREMIUM_PROBLEMS_LOCKED`); P40; O15 |
| VS20 `free_modules` permission | P38 |
| VS21 validator runs AI code unsandboxed | D28; P02a; P02c; O39; F2-A12 |
| VS22 `LIMIT 2000` | P08b |
| VS23 links to unknown hosts | P03 (L15); O35; F1-A3 |
| VS24 function grants | P11 (changed form, 11.1); F3-A11 |
| VS25 ZIP duplicate names | P02a |
| VS26 trash race | P41; F3-A12 |
| VS27 DOM clobbering in the player | P04 (guard); P15; F2-A6 |
| VS28 `/api/media` headers | P23 (changed form, 11.1); F3-A13 |
| VS29 approver sock puppets | P06 (`created_by_id`); P10 (trigger); P33 (changed form, 11.1); F4-A7 |
| VS30 option alt gives the answer | P05 (changed form, 11.1); F3-A10 |
| VS31 activity route | P17; F4-A8 |
| VS32 silent inline storage | P11, P37 (boot refusal); F3-A14 |
| VF1 learner lists load all tests | P08b |
| VF2 runner 1 MiB limit | D25; P02b (1 MiB gate error); P37 moved to Phase B, unconditional |
| VF3 bundle headroom | D13; §4b; P00 measurements; P17 (`content-api.ts`, `content-kit.tsx`); F4-A11 |
| VF4 budget chunk names | §4b; P04 (`describeFrame` in core); P25a manifest test; F2-A7 |
| VF5 Markdown embeds pull Figure into the entry | D10; P14; F2-A11 |
| VF6 e2e near its timeout | D21; P00b; P08 (`globalSetup`) |
| VF7 guard without `search_path` | §3; P10; F4-A9 |
| VF8 backfill misses the published version | P10; F4-A10 |
| VF9 project/system-design and P07 order | D18; P03; P07 (Needs P04, P05; folder commits; manifest last); F1-A1 |
| VF10 legacy fixture breaks with tracing | P04; F2-A9 |
| VF11 TL and mutation gates too late | D29; P35g, P36 in Phase B |
| VF12 content lane livelock | P16 moved to Phase A (waitMs, heartbeats, retry) |
| VF13 stale numbers, §16 launch items | R8, O13 (68/920/998, 60 modules); P02b, P03 (§16 #15); P44, P45, P46 |
| VF14 P02 too big | P02a/P02b/P02c; trace schemas frozen in P04 |
| VF15 G1 not file-disjoint | P02a moves the visual and MCQ-image rules; P04/P05 need P03; §6.2 list extended |
| VF16 P09 backfill from drafts | P09; F1-A4 |
| VF17 raw markers in old clients | D9; P20a (`embeds=1`); F1-A8, F2-A13 |
| VF18 v1.1 published too early | D30; P02b; P19, P20a, P20b, P44 flip the flags |
| VF19 picture intake on the request path | D28; P05 (18 MiB budget); P18 (worker phase); O12; F3-A8 |
| VF20 low-end phones | P15; P25a (gating perf test); F2-A6 |
| VF21 player and console keyboard gaps | P15; P24, P25a (320 px); P27, P31 (`content-keyboard.spec.ts`); F2-A6, F4-A16 |
| VF22 real-runner tests in parallel | P04, P13 (`*.runner.test.ts` single-fork project; seed test outside the runner); F2-A8 |
| VF23 Judge0 Python version | D26; P16; F2-A8 |
| VF24 critical path | §5, §6.1 (changed form, 11.1) |
| VF25 P29 too big | P29a/P29b/P29c; F4-A12 |
| VF26 Tests tab vs blob tests | P37 (`testsOf`); P32; F4-A13 |
| VF27 hash change for every item | P02a (golden hashes); P02b, P18 (fold only with pictures); F3-A17 |
| VF28 L1 blocks fixes to live items | D18; P03; P43; F1-A2 |
| VF29 hands-on tests too few | P02b (`group`); P03 (rule); P07 (samples, rule on); P32 (coverage) |
| VF30 one NAT IP per lab | P23 (limits per signed learner id); F3-A9 |
| VF31 1600 px only | P13 (800 px rendition); P14, P25b (`srcset`); O12; F3-A15 |
| VF32 tier backfill | P40 (`0087`) |
| VF33 one exhaustive migrate list | §3; P06; F4-A19 |
| VF34 core modules not in `browser.ts` | D12; P02b, P04, P08 (browser exports); P15 (peer dependency); F2-A7 |
| VF35 index build locks `audit_log` | §3 (`0076`); R4 |
| VF36 no nightly content run, baselines round trips | P00b |
| VF37 fallback line everywhere | P24; F1-A5 |
