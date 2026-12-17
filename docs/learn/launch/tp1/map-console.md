# TP1 map: console content management (P17, P26, P28, P29a–P33) vs code

Read on **origin/main @ ea947133** (TP0 #152 + #153 merged). The local checkout `claude/learn-v2` is behind main for code
(it has no 0097/0098, LearnSettings, learn-nav.ts). **Builders: branch from origin/main or merge main into learn-v2 first.**
Paths below are on origin/main.

## 0. Headline

- **NEXT-UI.md's status table (3 Dec) is stale.** P09 (0079), P11 (0082 + `ContentMediaStore`), P12 (0081 + `visual-store.ts`),
  P18 (intake/encode worker), P19 (`localizeItem` content-text.ts:404, `textOf` content-publish.ts:988), P21
  (content-view.ts), P22 (visual routes practice-routes.ts:416, prep-routes.ts:410) and P23 (learner picture routes
  media-routes.ts:272/:288, signer media-url.ts) **exist**. Every *console* slice of lane C (P17, P26 console half, P27–P33)
  is still **missing**. P10 (content_versions, staff_approvals, 409 managed_by_content) is **missing** and has **no
  migration number** in Learn's 0097–0109 reservation (F4's `NNNN_content_manager.sql` and P10's 0080 were never renumbered).
- **Format already carries most problem extras**; lesson video exists end to end; TOC is derivable. 0100 is not needed for
  *authoring*, but the **learner read path needs a projection home** for extras (see §3) — that is the real 0100 question.
- **Console index-*.js: 187.4 / 188 KB gz** (commit "TP0 integrate: budgets…", cap raised 187→188). ~0.6 KB headroom:
  every new screen must be a lazy chunk with its own budget line.

## 1. What EXISTS (do not rebuild)

### API (packages/api/src)
| Thing | Where | Notes |
|---|---|---|
| Bulk upload route `POST /practice-admin/content/uploads` | content-routes.ts:97 | `content:edit`; base64 ≤20 MiB; audit `practice.content_uploaded` |
| Upload list / detail | content-routes.ts:127, :137 | `readsReports` + `ownsReport`; store returns newest **50** only (content-store.ts:600) |
| Publish `POST /practice-admin/content/publish {upload, items?≤600}` | content-routes.ts:158 | `content:publish`; per-item `{published[], refused[{code}]}` |
| Item report fields **`languages`** (base first, then translation keys) and **`current {version, hash, state, publishedVersion, publishedHash, uploadId}`** | content-routes.ts:63–77 | P26's API half for languages is DONE |
| `ContentUploads.upload()` → `readBundle()` → private `#intake(actor, bundle, file, origin)` | content-uploads.ts:478, :520 | Split for P29a is half there: bundle reading and intake are separate; `#intake` is private and `origin.source` is `'console'|'repo'` |
| Intake caps | content-uploads.ts:233 `INTAKE_LIMITS = {waiting: 3000, uploadsPerHour: 60}` | an editor save routed as a 1-item console upload counts against 60/h |
| Publish of an upload's items | content-uploads.ts:1246 | `publish(actor, uploadId, only?)`; places items in tracks `#place` :1616, re-orders touched tracks from placements `#order` :1698, `saveTracks` :1750 |
| Projection: `hint = hints[0]` only | content-publish.ts:564, :584 | rungs 2–5 kept in item only |
| Lesson `video_url` → `prep_lessons.video_url` | content-publish.ts:770; 0019_prep.sql:22 | end to end today |
| Staff permissions `content:read/edit/review/publish/delete/export` | staff-auth.ts:96–111 | two-step + confirmed-email gating already modelled |
| Learner picture serving (open + signed, CDN purge) | media-routes.ts:255–359, media-url.ts | learner side only; **no admin media route** |
| Bank media route `/media` | bank-routes.ts:218, :245 | exams only (`exam:write`); F4 says content gets its own |

### Store (packages/store)
| Thing | Where |
|---|---|
| `content_items` (one row per slug: **current** version's `item` jsonb, `built`, `state`, `published_version/hash`, `problem_id`/`lesson_id`, `children`, `languages text[]` 0079, `media char(64)[]` 0082) | 0075_content_uploads.sql:67–100 |
| `ContentStore.item(ns, slug)` (whole row incl. item) | content-store.ts:1108 |
| `standing(keys)` (version/hash/publishedVersion or foreign) | content-store.ts:979 |
| `placements()` (published items' placement) | content-store.ts:1120 |
| `liveTexts`/`setLiveText`/`liveTracks`/`setTrackTexts`/`setSeo` (repair/reproject) | content-store.ts:1429–1729 |
| **No catalog list (keyset), no summary counts, no versions, no lifecycle** | — |
| `ContentMediaStore`: `library({query, after, limit})` keyset :493, `setHidden(useId)` :544, `rename(sha, {name, defaultAlt{en,hi-Latn}})` :562, `retire` :578, `block` :596, `remove` (refuses in-use, `MediaInUse`) :634, `usesFor` :480, `sweep`/`emptyTrash`/`moveToBlobs` | media-store.ts |
| `content_media` (sha256, default_alt en+hi-Latn, name, released_at…), `content_media_uses`, trash, blocklist | 0082_learn_media.sql:38, :120, :182, :191 |
| `content_upload_files` (0096) keeps uploaded ZIP for the worker | 0096_content_upload_files.sql:21 |
| `content_uploads.source CHECK IN ('console','repo')` | 0088_content_import.sql:15 |

### Console (packages/console/src)
| Thing | Where | Reuse for TP1 |
|---|---|---|
| Content group in sidebar: tabs problems / tracks / lessons / upload / potd | learn-nav.ts `LEARN_GROUPS` (content), `CONTENT_TABS` | add `content`, `catalog`, (`pictures`) tabs here; file is in index (keep tiny) |
| `PracticePanel` is lazy (`Practice-*.js` cap 18) and lazy-loads `BulkUpload`, `LearnSettings`, `LearnAnnouncements` | App.tsx:78; Practice.tsx:27–31, :121 | **the lazy-chunk pattern**: `const X = lazy(() => import("./X.tsx").then(m => ({default: m.X})))` inside Practice.tsx + `<Suspense>`; add `X-*.js` line to bundle-budget.json |
| BulkUpload (upload, poll, report, publish picked) | BulkUpload.tsx:108, `UploadReport` :252; `GATE_WORDS` :26, `TYPE_WORDS` :53, `NOT_ON_LEARN` :63, `standingOf` :73 | **renders no `languages`** (0 uses) → P26 console half missing; these maps are the content-shared.tsx candidates |
| content-kit: `ContentCan`, `Gate` (lock/two-step/confirmed-email button), `TwoStepBanner`, `showingNote` | content-kit.tsx:15, :34, :81, :95 | use on every content write button |
| kit: `PageFrame`, `FigureStrip`, `RowMenu`, `EmptyState`, `SkeletonRows`, `Banner`, `DropZone`, `StatBar`, `SettingsGroup` | kit.tsx:28–454 | **no Toolbar, no Pager** in console kit |
| brand ui/kit (console already imports `@parikshaa/brand/ui`): `Dialog`, `Drawer`, `Tabs/TabPanel`, `Tooltip`, `Menu`, `ToastProvider`; `Seg`, `Empty`, `Skeleton`, `ErrorState` | brand/src/ui.tsx:52–422; brand/src/kit.tsx:485 (`Seg`) | `Seg` for English/Hinglish switch; `Drawer` for previews/picker. `Pager` exists only in ContestKit.tsx:630 (**frozen file**: copy, do not import) |
| Drag reorder, no library: native HTML5 DnD + `GripVertical` handle + up/down fallback | ExamEditor.tsx:297–324 (`moveTo`, `dragging` state) | pattern for catalog builder |
| Legacy track editor (modules + items, up/down move, add lesson/problem) | PrepAdmin.tsx:96 `TrackForm` (move() ~:129) | writes `prep_tracks` via `PUT /practice-admin/tracks/:id` (api.ts:1510) |
| Legacy lesson editor incl. **video URL**, est minutes; quiz picker | PrepAdmin.tsx:315 `LessonForm`, :398 `LessonQuizForm` | legacy rows only, single language |
| Legacy problem editor | Practice.tsx:605 `ProblemEditor` | edits `practice_problems` directly |
| `CodeFields` | CodeFields.tsx:80 | edits core `CodeQuestion` (exam bank shape), **not** `dsa-problem@1`; reusable only for limits/checker widgets |
| Client methods | api.ts:1695–1710 (`contentUploads`, `contentUpload`, `uploadContent`, `publishContent`); type `ContentUploadItem.languages?` ~api.ts:2927 | |
| Audit words | components/actions.ts:163–164 (`practice.content_uploaded`, `_published`) | add new words here (not Home.tsx) |
| Console UI language toggle (Hindi) | language.ts (in index via App.tsx:58), hindi.ts (lazy `hindi-*.js` 5 KB) | owner 16 Dec: UI English only → deleting frees index bytes (~0.3–0.5 KB gz) |

### Format (docs/content, schemas generated into api/src/content/schemas.ts by scripts/content-schemas.mjs)
All Learn types are `additionalProperties: false`, both base and `$defs/text` (translation) — **any new field needs a schema
edit in base + text def + `node scripts/content-schemas.mjs` + CONTENT-FORMAT.md v1.2 note**. Optional additions do not
change existing hashes.

| Extra (TUF-STUDY-DEC:110–113, :76–81) | In format? | Projected to Learn? |
|---|---|---|
| Hints list (1–5 rungs) | ✅ `hints` common.schema `$defs/hints` (x-db :180); translatable in dsa `text` | 🟡 only `hints[0]` → `practice_problems.hint` |
| Companies | ✅ `tags.companies[{name, source, verified}]` (≤20) | ❌ nothing writes it at publish (x-db says prep_company_reports; no code) |
| Level L0–L4 (+ `rating`) | ✅ dsa/sql `level`, dsa `rating` | ❌ practice_problems has `difficulty` only |
| Similar problems | ✅ dsa/sql `related` (2–8 own slugs) | ❌ "resolved at publish" not built |
| Lesson video | ✅ `video_url` (lesson.schema.json:81) | ✅ prep_lessons.video_url |
| Lesson TOC | ✅ derivable: `sections[].heading` required, rendered as `##` in body | Learn shows a *module* TOC (LearnLesson.tsx:519), not in-lesson headings; no data change needed |
| Problem video URL | ❌ (add optional `video_url` to dsa/sql) | ❌ |
| "Now your turn" output-predict MCQ | ❌ for problems (lesson has `quiz` of `$defs/mcq_inline`) → add optional `check: mcq_inline` (or `checks[] ≤3`) to dsa/sql + text def | ❌ |
| Doubts (FAQ) | ❌ → add `doubts[{q, a}]` | ❌ |
| Interview follow-ups | ❌ structured (prose in editorial §5) → add `follow_ups[{q, a?}]` | ❌ |
| Fun facts | ❌ → add `facts[]` (strings) | ❌ |
| Hinglish video | ❌ (one `video_url` for both) → optionally add `video_url` to lesson `text` def | — |

## 2. Slice status vs code

| Slice | API | Store | Console | Verdict |
|---|---|---|---|---|
| **P17** list + item page | ❌ no `content-manager.ts`, no `/items` routes | ❌ no catalog/keyset/summary; `item()` only | ❌ no Content.tsx/ContentItem.tsx, no Toolbar/Pager | missing |
| **P26** languages + visual previews | ✅ `languages` on item report | ✅ 0079 `languages` | ❌ no EN/HG pills, no 'HG missing', no filter; no VisualPreview/visuals admin route | API half done, console missing |
| **P27** lifecycle (unpublish/retire) | ❌ | ❌ (needs P10 columns) | ❌ | missing; out of TP1 minimum |
| **P28** picture library | ❌ no `/practice-admin/content/media*` | ✅ library/rename/retire/hide/block/remove | ❌ | store ready; **staging bucket waits on O28** (tracker 142y: "pictures bucket O28", encoder self-test OOM → `MEDIA_SELF_TEST=warn`) |
| **P29a** JSON editor EN/Hinglish | ❌ no check/create/saveDraft | half: `#intake` split exists | ❌ | missing |
| **P29b/c** Form editors | ❌ | — | ❌ (mock only: a-content.tsx `AdmProblemEditor` :227, `AdmLessons` :972) | missing |
| **P30** publish-from-Content, review rule, versions, rollback | 🟡 publish by upload exists | ❌ no content_versions (P10) | ❌ | missing; minimal "Publish" possible via existing route (§4) |
| **P31** bulk + export | 🟡 publish takes ≤600 | — | ❌ | missing |
| **P32** tests tab | ❌ | tests in `learn-tests` bucket (#126) via TestSets | ❌ | missing |
| **P33** two-person removal / picture block | ❌ | `block()` exists; no staff_approvals | ❌ | missing (needs P10 + migration number) |

## 3. Hazards the builders must know

1. **`content_items.item` is the current version, not the live one.** A newer draft overwrites `item` while the older
   version stays live (§2a version rule). So Learn must not read extras from `content_items.item`; they need a
   publish-time projection. Options: (a) 0100 = one `practice_problems.extras jsonb` (+ overlay keys in `translations`)
   — smallest, safest; (b) no migration: a Learn-only key inside `practice_problems.question` jsonb (not zod-parsed by
   practice-store; `candidateQuestion` core/candidate-view.ts:123 would strip it, so the learner route must read it
   explicitly) — works but muddies the exam bank shape. **Recommend (a)**: format carries extras (no 0100 for authoring),
   0100 is a one-column projection. Owner decision text says "0100 only if the item format can't carry them": record
   the nuance in Faisle.
2. **Publish re-orders tracks.** `#place`/`#order` (content-uploads.ts:1616–1750) rebuild every touched track's module
   and item order from items' `placement`. A console drag-reorder of `prep_tracks` (legacy TrackForm, or a new builder
   writing prep_tracks) is **overwritten by the next publish** touching that track. The 0099 catalog builder must own
   order: either publish stops ordering tracks that the catalog owns, or placement becomes "first placement only".
3. **Legacy editors still write content-owned rows** (Practice.tsx `ProblemEditor`, PrepAdmin.tsx `LessonForm`/`TrackForm`):
   P10's 409 `managed_by_content` is missing. The reverse is refused: §2a "A slug that belongs to a problem or lesson
   not made by an upload … is refused", so hand-made rows cannot be opened in a content editor.
4. **Editor concurrency without P10 columns**: same-version re-upload of a never-published draft *replaces* it (§2a) —
   two editors can overwrite each other. The save route must check `expect {version, hash}` against `ContentStore.item()`
   / `standing()` in the same transaction as `createUpload` (F4's `base_version/base_hash` columns need a migration).
5. **List cost**: deriving level/topics/places from `item` jsonb detoasts whole items (DSA items are large). TP1 list
   should filter only on real columns (`type`, `state`, `languages`, `published_version`, title/slug `q`) with keyset
   `(updated_at, namespace, slug)` and never select `item`/`built`; level/topic filters wait for P10-style columns.
6. Language words: owner 16 Dec — content EN + Hinglish only. TUF-PARITY §4 TP1 and NEXT-UI P29a still say "3 bhasha"
   in places; the Seg is **English / Hinglish** (`translations["hi-Latn"]`, base marked). Console chrome English only.
7. Contest files frozen: do not import `ContestKit.tsx` `Pager`; build a small `Pager`/`Toolbar` in content-kit or kit.

## 4. Smallest TP1 console scope (owner builds + publishes a full sheet/course, EN + Hinglish, no code)

Principle: an editor save = **a one-item console upload through the existing `#intake`** (all gates, existing report +
poll UI), and **Publish = the existing `POST /practice-admin/content/publish {upload: current.uploadId, items:[key]}`**.
No content_versions, no new source value, no P10 migration. Versions/rollback/review/bulk/export/tests/approvals (P30–P33)
stay after TP1.

| # | Slice | API / store | Console (lazy chunk → budget line) | Size |
|---|---|---|---|---|
| C1 | **P17-lite list + item page** | store `catalog({type, state, lang, q, after, limit≤100})` keyset on content_items without item/built; `summary()` counts by type×state; `detail(ns, slug)` = item + last report + languages. New `content-manager.ts` + `content-manager-routes.ts` (`GET /practice-admin/content/items`, `/items/summary`, `/items/:ns/:slug`), `content:read`, person-only detail, audit sampled. `npm run openapi` | `Content.tsx` (FigureStrip counts, Toolbar: search + type/state/"Missing Hinglish" filters, Pager, 5 states, phone cards ≤860 px) → `Content-*.js`; `ContentItem.tsx` (Overview, EN/HG pills, rendered preview via brand markdown, last report, Publish button through `Gate`) → `ContentItem-*.js`. Move `GATE_WORDS`/`TYPE_WORDS`/`standingOf`/report list to `content-shared.tsx` (import from BulkUpload and ContentItem) | L |
| C2 | **P26 languages half** | done | EN/HG pills + dashed "Hinglish missing" + "Missing a language" filter in shared GateReport (BulkUpload + ContentItem) | S |
| C3 | **P29a-lite editor (JSON, both languages)** | `ContentUploads.editItem(actor, {item, expect})`: wraps the item in a synthesized `bundle@1` (manifest: bundle_id `editor-<ns>-<slug>`, version, title, author=actor, licence/originality from the kept manifest) → `#intake` (source `console`); refuse 409 `changed` when `expect` ≠ current; 422 `slug_fixed`/`type_fixed`. `POST /check` (gates 1–2 + duplicate + standing, stores nothing). Routes `POST /items`, `PUT /items/:ns/:slug/draft`, `POST /check` | `ContentEditor.tsx` → `ContentEditor-*.js`: Seg **English / Hinglish** (base vs `translations["hi-Latn"]`, base marked), JSON textarea with pointer-located problems, dirty guard (beforeunload like ExamEditor.tsx:86–90), Save draft → shows the one-item upload report (poll) → Publish | L |
| C4 | **P29b-lite Form: Learn extras + lesson + MCQ** | format v1.2: optional `video_url`, `check` (mcq_inline, "now your turn"), `doubts[]`, `follow_ups[]`, `facts[]` on dsa/sql (+ text def), lesson `video_url` in text def (optional); `scripts/content-schemas.mjs`; content-rules lengths; projection home per §3 (0100 one column, or question key); `hints[1..]`, `level`, `related`, `tags.companies` projected too | Form tab inside ContentEditor (same chunk or `ContentForm-*.js`): per-language fields for hints list (1–5), video URL, companies, level, similar (slug picker from C1 list), doubts, follow-ups, facts, now-your-turn MCQ; full Form for `lesson` (sections list with kind/heading/body/code, quiz, video_url, est_minutes, outcomes) and `mcq`. DSA/SQL **new** items stay bundle/JSON (P29c later) — a sheet mostly links the ~1k published DSA problems | L |
| C5 | **Catalog builder (0099)** | other mapper's schema (hub→roadmap→course/sheet→section→sub-section→item, EN + Hinglish titles); fix hazard §3.2 | `Catalog.tsx` → `Catalog-*.js`: tree with native DnD + keyboard (Alt+↑/↓, ExamEditor.tsx:297 pattern + up/down buttons), item picker = C1 list in a `Drawer`, title/description per language (Seg), publish catalog via `Gate` | L |
| C6 | **P28 picture library** — *only if O28 bucket is live* | admin routes over existing `ContentMediaStore` (`GET /media?q&cursor`, `GET /media/:sha/uses`, `PATCH /media/:sha {name, defaultAlt{en,hi-Latn}, retired}`, `POST /uses/:id/hide`, `DELETE` when unused); `POST /media` through the existing encoder worker (content-media-encode.ts, child process) | `MediaLibrary.tsx` → `MediaLibrary-*.js` (grid, 64 px signed thumbs, alt per language, uses, picker in Drawer for C4) | L |

Deferred out of TP1 (need P10 + a migration number not reserved): P27 lifecycle, P30 versions/rollback/review rule,
P31 bulk/export, P32 tests tab, P33 approvals/block. Put C6 in "Ruka hua kaam" if O28 still waits.

### Budget plan
- Keep index untouched: new tabs only via `learn-nav.ts` entries + lazy imports in Practice.tsx. Optionally delete console
  `language.ts`/`hindi.ts` (English-only UI) to win back index bytes.
- New lines in bundle-budget.json `packages/console/dist`: `Content-*.js` ~6, `ContentItem-*.js` ~6, `content-shared-*.js`
  ~3 (if split), `ContentEditor-*.js` ~10, `Catalog-*.js` ~7, `MediaLibrary-*.js` ~5 (+ `.css` 1 each where used).
  Practice-*.js (18) gains only lazy stubs.
- Run `npm run build:clients && npm run budget`, `npm run openapi` after routes.

### Tests to add (pattern: existing BulkUpload.test.tsx, LearnSettings.test.tsx with axe; api content-uploads.test.ts)
content-manager-routes.test.ts (list keyset, 404, permission, person-only), editItem tests (409 changed, slug_fixed,
same-hash skip, Hinglish-only edit), schema v1.2 tests (content-format-v11.test.ts sibling), Content/ContentItem/
ContentEditor/Catalog component tests with axe, e2e extension of content-upload.spec.ts (edit → save → publish).

## 5. Mock references (design source: docs/learn/mock-v3/app/src/admin)
a-content.tsx: `AdmContent` :2058 (tabs Items :1555 / Upload :1756 / Media :1870 / Approvals :1992), `ItemPage` :2556
(Edit :2255, Tests :2354, Versions :2411, `PreviewText` :2771), `LangChips` :1491, `ContentFilters` :1523,
`AdmProblemEditor` :227, `AdmLessons` :972 (block editor, "Hindi version" → now Hinglish), `AdmRoadmaps` :1057 (graph
editor "Add node"). akit.tsx: `Toolbar` :171, `Pager` :191, `useSelection` :210, `ReasonDialog` :285, `BulkBar` :358.
DESIGN-SYSTEM.md:35 maps these to Content*.tsx, content-kit.tsx, VisualPreview.tsx, MediaLibrary.tsx.
