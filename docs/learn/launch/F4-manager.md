# F4: Content manager in the console (list, edit, add, publish, unpublish, delete, history, media)

Design only (29 Nov 2026). Nothing in the repo is changed by this file. Code was read on branch `claude/learn-v2` at
`5539435`. This is the "admin CRUD" feature that F1 (`F1-bilingual.md` §8) calls F6, and it supplies the media
library that the images feature (F8 in F1's numbering) builds on.

The owner's ask (Hinglish, translated): *"Admin panel se editable, manageable: new, add, delete, update ho; sab secure
ho; questions me images ki need ho to vo bhi upload."* Content arrives through Bulk upload (row 141). F4 is what staff
use once it is there: they find any item, fix it, publish it, take it down, see what changed and undo it.

## Review amendments (29 Nov 2026)

After the security and feasibility review, the integrated plan (`PLAN.md`, same folder) changed parts of this design.
Where this section or PLAN.md differs from the text below, they win. Slice names (P06, P10, P17, P29a, …) are
PLAN.md's.

- **F4-A1 (VS6) Legacy writes move in the roles slice.** P06 moves every Learn-content write off the shared exam write
  permission: `POST /practice-admin/problems`, `PATCH /practice-admin/problems/:id`, `POST/PUT
  /practice-admin/lessons[/:id]`, `PUT /practice-admin/lessons/:id/quiz` → `content:edit`; anything that sets
  `published`, `POST/PUT /practice-admin/tracks[/:id]` (order and placement move the Plus line) and `PUT
  /practice-admin/potd/:day` → `content:publish`. The 409 `managed_by_content` guard ships with the storage slice
  (P10), before publishing opens, not with the lifecycle slice. Tests: a recruiter and an author key get 403 on each.
- **F4-A2 (VS8) Two-step sign-in.** The user `Actor` gains `totpEnabled` (from `staff_users.totp_enabled_at`); `can()`
  refuses `content:publish`, `content:review`, `content:delete` and `content:export` to a user without it (403
  `two_factor_required`, pointing to account settings); the console `Gate` names the reason.
- **F4-A3 (VS16) Who may read the bank.** New permission `content:export` (person only, TOTP, audited with the keys).
  Person-only: item detail JSON, version JSON, tests, activity, draft visual docs and export (API keys get 403); item
  detail reads are audited as `practice.content_viewed` (1 in 20). API keys (`content_editor`) may upload, read their
  own upload reports, call `/check` and save drafts, nothing else. The §3.8 "API key" column narrows to that.
- **F4-A4 (VS5) Fast path fails closed.** `built.inputsHash = sha256(item with only the declared text-only paths
  removed)`; the text-only paths are F1's `$defs/text` walker paths, `translations`, picture alt/caption and visual
  alt/caption/label, **excluding** base-language MCQ `options` and numeric `answer`/`unit`. Any other change reruns
  every gate. `content-reuse.test.ts` has one case per non-text field. (§3.12)
- **F4-A5 (VS17) One publish path.** The Bulk upload tab's `POST /practice-admin/content/publish`, `POST /bulk`
  publish and rollback-with-publish all go through `publishCurrent(actor, key, expect)`, with `expect {version, hash}`
  required per item; the review rule, `checks_outdated` and the retired check apply to every path, and an approval is
  tied to its `{version, hash}`.
- **F4-A6 (VS18) Org isolation and approvals.** Every id- or sha-keyed write has a route test where another org's staff
  get 404 and the row is unchanged. `decideApproval` does `SELECT … FOR UPDATE` on the approval in the same transaction
  as the purge or block, reads the target from the stored row, re-checks that the item is still retired and in this
  org, and sets `done_at` in that transaction.
- **F4-A7 (VS29) Approvers.** An approver needs TOTP and an account older than 7 days. `staff_users.created_by_id`
  (migration `0076`) is stored and shown on the approval card ("created by the requester"), not used to refuse, because
  the owner creates every staff account today. A trigger on `content_versions` refuses `item := NULL` without a done
  `content.purge` approval.
- **F4-A8 (VS31)** `GET /items/:ns/:slug/activity` is person-only and returns only `action`, `at`, the actor's name and
  `version`/`hash` for `content:%` targets.
- **F4-A9 (VF7)** `content_items_guard()` is created with `SET search_path = ''` and `public.`-qualified names (the 0057
  pattern), so the existing migrate test stays green; the same for every function the plan adds.
- **F4-A10 (VF8)** The `content_versions` backfill adds a second row for items whose published version differs from the
  current one (`item` from `content_upload_items` with `hash = c.published_hash`, `built` NULL, `first_published_at =
  c.published_at`), so `discardDraft` and rollback to the published version work for items that have a waiting draft.
- **F4-A11 (VF3) Bundle budgets.** New client methods live in `packages/console/src/content-api.ts` (a `ContentClient`
  over `ConsoleClient`'s fetch) and new kit pieces in `components/content-kit.tsx`, imported only by the lazy Content
  chunks; `Home.tsx` takes audit words from a small map; the console `index-*.js` budget does not move.
- **F4-A12 (VF25)** S5 is split: P29a routes + JSON editor in both languages; P29b Form editors for MCQ and lesson with
  pictures; P29c Form editors for DSA and SQL, and Duplicate.
- **F4-A13 (VF26)** The Tests tab reads through `testsOf(orgId, key, version)` (inline or `learn-tests` blob, PLAN P37)
  and also shows hands-on and SQL dataset coverage.
- **F4-A14 (D1) Media.** The media manager sits on F3's `content_media` with F4's library columns; the migration part 6
  over `question_media`, `POST /media` through `QuestionMedia.add`, and per-version `content_media_uses` are dropped;
  history is `content_versions.media`.
- **F4-A15 (VS15) Limits.** `/check`, `/items` and `/draft`: 30/min per user plus a per-org cap; export: 5 an hour per
  user, ≤ 600 items, ≤ 50 MiB streamed; pending upload items per org ≤ 3,000 and uploads per org per hour ≤ 60 (429
  `busy`).
- **F4-A16 (VF21)** New e2e `content-keyboard.spec.ts`: row selection with Space and Shift+Arrow, a bulk action, focus
  back on the list, and a dialog completed by keyboard only.
- **F4-A17** Migrations are `0076_content_roles.sql` and `0080_content_manager.sql` (PLAN §3).
- **F4-A18 (VS12)** `media.block` also writes `content_media_blocklist (source_sha256)`, hides every use and purges the
  CDN tag; a purge empties the item's `content_versions.media`.
- **F4-A19 (VF33)** `migrate.test.ts` compares with the migrations directory instead of one hand-kept list; each
  migration's checks go in its own `migrate-<nnnn>.test.ts`.

---

## 1. Goal

One console screen, **Content**, where staff with the right role can:

1. **Find** every content item on the practice site, whether it came from an upload or was made by hand (starter
   packs, bank publishes, console lessons). Search it and filter it by type, track, module, level, tier, state,
   language and source.
2. **View** an item the way a learner will see it. Staff also see what learners cannot: its gate report, its tests by
   group, its warnings, and how learners use it.
3. **Edit** an item through a form for the common fields, or through the raw JSON, which is checked against the same
   schema. An edit runs **the same gates as an upload** and becomes a draft. Only a person with publish rights can
   make it live.
4. **Add** a new item, from a template or by duplicating one.
5. **Unpublish** an item (hide it now), **republish** it, and **retire** it (soft delete). Retiring has a fixed rule
   for items learners have already attempted. **Purge** removes content and needs a second person to approve it.
6. Keep a **version history** of every item, with a diff between versions and a **rollback** to any version.
7. Run a **media manager** for pictures: upload, alt text in both languages, where each picture is used, retire, and
   block (4-eyes).
8. Apply **bulk actions** to a selection: publish, unpublish, republish, re-run checks, export and retire.
9. Control **who may do what** with new `content:*` permissions and two new roles, keep a review step for premium
   content, and record **an audit entry for every write**.

Done means a reviewer can take an item that learners report as wrong, open it, fix it, see the gates pass, have it
checked by a second person, publish it, and undo it in one click if the fix was wrong. Every step is in the audit
log, and nothing a learner did with the item is lost.

---

## 2. Current state (what exists)

| Area | What is there | File |
|---|---|---|
| Staging tables | `content_uploads`, `content_upload_items`, `content_items` (one row per `(namespace, slug)` holding the **current** version only: `item`, `built`, `state draft\|published`, `published_version/hash/at/by`, `problem_id`, `lesson_id`, `children`). The tables are staff-only under RLS (`tenant_isolation` RESTRICTIVE + `<t>_staff`). Grants are `SELECT, INSERT, UPDATE`, with **no DELETE** | `packages/store/migrations/0075_content_uploads.sql` |
| Store | `createUpload`, `uploads`, `upload`, `claimNext`, `releaseItem`, `finishItem` → `#keep` (the version rule, inside a transaction), `standing`, `item`, `markPublished`. `versionDecision()` is the owner's rule from 17 Nov | `packages/store/src/content-store.ts` |
| Intake + worker + publish | `ContentUploads.upload()` runs gates 1–2, the duplicate check (`TextIndex`, which skips an item's own key) and the version standing. The worker claims one item at a time and calls `runGates`. `publish(actor, uploadId, only?)` refuses an item that a later upload changed. `SiteWriter` writes problems, lessons, quiz and hands-on children and track placement | `packages/api/src/content-uploads.ts` |
| Parse, schema, rules, gates, projection | `readBundle`, `contentHash` (SHA-256 of canonical JSON), `schemaProblems` (ajv 2020 on generated `content/schemas.ts`), `ruleProblems`, `runGates`, `project`, `projectionProblems` | `content-bundle.ts`, `content-rules.ts`, `content-gates.ts`, `content-publish.ts`, `content/schemas.ts` (from `scripts/content-schemas.mjs`) |
| Routes | 4 routes under `/practice-admin/content` (tag "Practice (staff)"): upload and publish need `exam:write`; history and report need `exam:read_key`. Audit `practice.content_uploaded` / `practice.content_published` | `packages/api/src/content-routes.ts`, words in `packages/console/src/components/Home.tsx` `ACTIONS` |
| Console | Practice → **Bulk upload** tab (`BulkUpload.tsx`, its own lazy chunk, 5 KB budget), with `GATE_WORDS`, `TYPE_WORDS`, `standingOf`, polling and the report. Practice → Problems has `ProblemEditor`, which **PATCHes the projection** (`practice_problems`) directly. Lessons and Tracks are in `PrepAdmin.tsx` | `packages/console/src/components/{BulkUpload,Practice,PrepAdmin}.tsx`, `api.ts` (`contentUploads`, `contentUpload`, `uploadContent`, `publishContent`) |
| Live tables | `practice_problems` has **no DELETE grant** (`0013_practice.sql:209`). It is referenced by `practice_submissions`, `prep_items`, `prep_potd`, `prep_saved`, `prep_lesson_quiz`, `prep_code_shares`, `class_lab_signoffs`, `prep_company_reports` and `contests.problem_ids`. `prep_lessons` is referenced by `prep_lessons_done`, `prep_items` and `prep_lesson_quiz`. Learner RLS reads only `published` rows | `0013`, `0019`, `0021`, `0046`, `0065` |
| Media | `question_media` (org, sha256, mime, bytes, uploaded_at; **no name, alt or uses**). `POST /media` accepts PNG/JPEG/GIF/WebP up to 2 MB, sniffed by signature, never SVG, and needs `exam:write`. `GET /api/media/:sha256` is public, immutable, `nosniff` and `CSP default-src 'none'`. MCQ `images` in a bundle currently **fail gate 2** (`MCQ_IMAGES_PASS = false`) | `0012_question_media.sql`, `packages/store/src/question-media.ts`, `packages/api/src/bank-routes.ts` 217–266, `content-rules.ts:41` |
| Permissions | `Permission` and `GRANTS` in `staff-auth.ts`. `exam:write` belongs to `owner`, `author` **and `recruiter`**. Person-only rule in `can()`. `UNTIL_VERIFIED`. Roles are a DB CHECK on `staff_users` and `api_keys` (changed last in `0071_hire.sql`) | `packages/api/src/staff-auth.ts`, `packages/store/src/identity-store.ts:19` |
| Audit | `audit_log` (append-only trigger). Indexed on `(org_id, at DESC)` only. `ExamService.recordAudit(actor, action, target, detail)` | `0003_tenancy.sql:90`, `packages/api/src/service.ts:1735` |
| Design | Admin plan with roles, Content screens, the History tab and 4-eyes on content delete, all approved by the owner (20 Oct: 8 roles + 4-eyes). Mock screens `AdmProblems`, `AdmProblemEditor`, `AdmAptitude`, `AdmLessons`, with `akit.tsx` (`Gate`, `FourEyes`, `Toolbar`, `Pager`, `useSelection`, `Status`, `RowMenu`). Console kit: `PageFrame`, `FigureStrip`, `RowMenu`, `EmptyState`, `SkeletonRows`, `Banner`, `DropZone`, `StatBar`, `ago`. Brand: `Dialog`, `Drawer`, `Tabs`, `Menu`, `Tooltip`, `useToast`, `Seg`, `Meter`, `ErrorState`, `Markdown` | `docs/learn/ADMIN-PANEL.md` §1, §3.2–3.7; `docs/learn/DESIGN-SYSTEM.md` §1, §8, §9; `docs/learn/mock-v3/app/src/admin/{a-content,akit}.tsx`; `packages/console/src/components/kit.tsx`; `packages/brand/src/{ui,kit,markdown}.tsx` |

**Gaps that F4 closes:**

1. There is no list of everything. Bulk upload shows one upload at a time, and Practice → Problems shows
   projections without versions, tiers or levels.
2. An uploaded item can only be changed by uploading it again. The console `ProblemEditor` writes to the projection,
   so `content_items` and Learn **drift apart**, and the next publish silently overwrites the hand edit (F1 risk 5).
3. There is **no history**. `content_items` keeps only the current version, and `content_upload_items.item` is
   cleared once the report is written. Nothing can be diffed or rolled back.
4. An uploaded item has no **unpublish** step (only the projection checkbox) and nothing has **delete**: there is no
   DELETE grant, and there is no rule for items learners have already touched.
5. Pictures have **no library**: no name, alt text, list of uses or takedown.
6. Permissions are **too broad**: a `recruiter`, through `exam:write`, can upload and publish Learn content today,
   and an API key with role `author` can publish. Nothing separates "can edit" from "can publish", and 4-eyes does
   not exist anywhere in the code.

---

## 3. Design

### 3.1 Principles

1. **One pipeline.** A console edit, a new item, a rollback and a re-check all become a one-item **upload** with
   `source` `editor`, `rollback` or `recheck`. That upload runs through the existing intake (gates 1–2, duplicate,
   version), the existing worker (gates 3–11 on the runner), the existing `#keep` (version rule) and the existing
   publish code. F4 adds no second set of checks.
2. **`content_items` is the truth for managed items, and the projection is derived from it.** A problem or lesson
   that an upload owns can no longer be edited through `PATCH /practice-admin/problems/:id` or `PUT
   /practice-admin/lessons/:id`. Those routes answer 409 `managed_by_content`.
3. **Nothing a learner touched is ever hard-deleted.** Retire hides it, purge redacts it, and learners' own rows stay.
4. **Every write carries what it expects** (`expect: {version, hash}`) and is refused with 409 `changed` if someone
   else moved the item meanwhile. This is optimistic locking, with no lost updates.
5. **Every write is audited per item** (`target = "content:<namespace>:<slug>"`), with a reason wherever learners
   are affected.
6. **Extend, don't fork.** F4 reuses `content_uploads`, `content_items`, `question_media`, `audit_log` and the
   console kit, and extracts shared pieces out of `BulkUpload.tsx` rather than copying them.

### 3.2 Lifecycle and states

The column `state` (`draft | published`, meaning "the current version is the published one") stays as it is. F4 adds
`live` and the lifecycle timestamps. The console derives the label from them:

| Label (badge tone) | Condition | Learners see | Next actions |
|---|---|---|---|
| **Checking** (live) | an upload item for this slug is `pending`/`checking` | unchanged | wait, then open the report |
| **Draft** (info) | `published_version IS NULL` | nothing | Edit, Publish, Discard draft |
| **Live** (ok) | `live` and `state = 'published'` | the published version | Edit, Unpublish, Retire, Roll back |
| **Live · vN waiting** (brand) | `live` and `version > published_version` | the published version | Publish vN, Discard vN, Edit |
| **Unpublished** (plain, dashed) | `published_version IS NOT NULL`, not `live`, not retired | nothing (RLS: `published = false`) | Republish, Retire, Edit |
| **Retired** (plain, archive icon) | `retired_at IS NOT NULL` | nothing; their own history stays | Restore, Request removal |
| **Removed** (bad) | `purged_at IS NOT NULL` | a "removed" placeholder in their own history | none |
| **Not versioned** (chip, with any of the above) | a hand-made problem or lesson (no `content_items` row) | per `published` | open in its old editor, Unpublish, Republish, Retire |

### 3.3 Format: what an edit produces

There is **no new content format.** The console edits the same `parikshaa.content/<type>@1` JSON that
`docs/content/CONTENT-FORMAT.md` defines, `$file` already resolved. Rules for an edit:

- The `slug` and `schema` (type) cannot change. The server refuses with 422 `slug_fixed` / `type_fixed`. To change
  them, duplicate the item to a new slug and retire the old one.
- **The server sets `version`, and the editor does not.** If the current version was never published (a draft or a
  waiting draft), the edit keeps that version and replaces the draft. This is the owner's "re-upload updates the
  draft" rule (`versionDecision` → `replace`). If the current version is published, the edit becomes
  `current.version + 1`. `contentHash` is computed after the version is set.
- `authoring` is kept as written. The version's author is recorded in `content_versions.created_by_*`, not inside the
  JSON.
- **The manifest is synthesised** for an editor upload: `bundle_id "console"`, `version 1`, `title "Edit: <title>"`,
  `author <staff name>`, and `tracks` = the site's tracks (`prep_tracks` with their module titles) ∪ the `tracks` of
  the item's original upload manifest. With this, the existing rule "placement names a declared track" keeps
  working, and `SiteWriter.#place` can still create a track the original bundle declared.
- **Bundle uploads after a console edit:** an upload with a version ≤ the console's version is refused by the version
  rule ("older version"). When an upload *replaces* an unpublished draft whose current version came from the editor,
  its report gets the warning "replaces a console edit by <name> (vN)". Staff use **Export** (3.7) to pull console
  edits back into the team's source files.
- **Add new:** `POST /practice-admin/content/items` takes a whole item. The version defaults to 1, and the existing
  foreign-slug rule still refuses starter-pack and hand-made slugs. Templates are one small, valid item per type,
  generated by a script from `content/samples/` (`scripts/content-templates.mjs` →
  `packages/api/src/content/templates.ts`), because the Docker runtime has no `docs/` or `content/` folders. The same
  `--check` drift test applies as for `content-schemas.mjs`. **Duplicate** opens New with a copy of the item, the slug
  cleared and the version set to 1.

### 3.4 Data model and migrations

There are two migrations, so each slice ships its own. The numbers are **the next free ones when built** (F1 plans
`0076_text_languages.sql` and F2 `0077_content_visuals.sql`, so these are likely `0078` and `0079`). Both only add
things: `ADD COLUMN` with constant defaults, new tables and a backfill on small tables. Neither rewrites data.

**`NNNN_content_roles.sql` (slice S1)**, following the `0071_hire.sql` pattern:

```sql
-- Content roles (F4): one who edits Learn content, one who reviews and publishes it.
ALTER TABLE staff_users DROP CONSTRAINT staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer'));
-- A pipeline may upload bundles and save drafts (content_editor); publishing is a person's.
ALTER TABLE api_keys DROP CONSTRAINT api_keys_role_check;
ALTER TABLE api_keys ADD CONSTRAINT api_keys_role_check
  CHECK (role IN ('author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'content_editor'));
-- An item's history in the audit log, read by target.
CREATE INDEX audit_log_target_idx ON audit_log (org_id, target, at DESC);
```

**`NNNN_content_manager.sql` (slice S2, with additions in S9 and S10 as noted):**

```sql
-- The content manager (F4): history, lifecycle and filters for content_items.
-- Staff only, like 0075: no learner policy on any table here.

-- 1. Where an upload came from, and what an edit was made from.
ALTER TABLE content_uploads ADD COLUMN source text NOT NULL DEFAULT 'bundle'
  CHECK (source IN ('bundle', 'editor', 'rollback', 'recheck'));
ALTER TABLE content_upload_items ADD COLUMN base_version integer;   -- null for a bundle
ALTER TABLE content_upload_items ADD COLUMN base_hash text;         -- refused at finish if the item moved on

-- 2. Lifecycle, filter columns and the gates' version on the current item.
ALTER TABLE content_items
  ADD COLUMN live                boolean NOT NULL DEFAULT false,     -- learners see the published version now
  ADD COLUMN unpublished_at      timestamptz,
  ADD COLUMN unpublished_by_id   text,
  ADD COLUMN unpublished_by_name text,
  ADD COLUMN unpublished_reason  text CHECK (unpublished_reason IS NULL OR length(unpublished_reason) BETWEEN 10 AND 500),
  ADD COLUMN retired_at          timestamptz,
  ADD COLUMN retired_by_id       text,
  ADD COLUMN retired_by_name     text,
  ADD COLUMN retired_reason      text CHECK (retired_reason IS NULL OR length(retired_reason) BETWEEN 10 AND 500),
  ADD COLUMN purged_at           timestamptz,
  ADD COLUMN purge_approval_id   text,
  ADD COLUMN source              text NOT NULL DEFAULT 'bundle' CHECK (source IN ('bundle', 'editor', 'rollback', 'recheck')),
  ADD COLUMN edited_by_id        text,             -- who made the current version
  ADD COLUMN edited_by_name      text,
  ADD COLUMN gates_version       integer NOT NULL DEFAULT 1,
  ADD COLUMN tier                text CHECK (tier IS NULL OR tier IN ('public', 'premium')),
  ADD COLUMN level               text CHECK (level IS NULL OR level ~ '^L[0-4]$'),
  ADD COLUMN difficulty          text CHECK (difficulty IS NULL OR difficulty IN ('easy', 'medium', 'hard')),
  ADD COLUMN topics              text[] NOT NULL DEFAULT '{}',
  ADD COLUMN places              text[] NOT NULL DEFAULT '{}',     -- "<track>/<module>" per placement
  ADD CONSTRAINT content_items_live_needs_published CHECK (NOT live OR published_version IS NOT NULL),
  ADD CONSTRAINT content_items_retired_not_live CHECK (retired_at IS NULL OR NOT live),
  ADD CONSTRAINT content_items_purged_was_retired CHECK (purged_at IS NULL OR retired_at IS NOT NULL);

-- Backfill: live means the projection is shown now (a projection may have been hidden through the old checkbox).
UPDATE content_items c SET
  live = COALESCE((SELECT p.published FROM practice_problems p WHERE p.org_id = c.org_id AND p.id = c.problem_id),
                  (SELECT l.published FROM prep_lessons l WHERE l.org_id = c.org_id AND l.id = c.lesson_id), false)
         AND c.published_version IS NOT NULL,
  tier = c.item->>'tier', level = c.item->>'level', difficulty = c.item->>'difficulty',
  topics = COALESCE(ARRAY(SELECT jsonb_array_elements_text(c.item #> '{tags,topics}')), '{}'),
  places = COALESCE(ARRAY(SELECT (p->>'track') || '/' || (p->>'module') FROM jsonb_array_elements(COALESCE(c.item->'placement', '[]')) p), '{}'),
  edited_by_id = u.created_by_id, edited_by_name = u.created_by_name
FROM content_uploads u WHERE u.org_id = c.org_id AND u.id = c.upload_id;

CREATE INDEX content_items_recent_idx ON content_items (org_id, updated_at DESC, namespace, slug);
CREATE INDEX content_items_problem_idx ON content_items (org_id, problem_id) WHERE problem_id IS NOT NULL;

-- 3. Every version an item has had: what it was, where it came from, who made it, and its review.
CREATE TABLE content_versions (
  org_id             text        NOT NULL REFERENCES organisations (id),
  namespace          text        NOT NULL CHECK (namespace IN ('problem', 'lesson')),
  slug               text        NOT NULL,
  version            integer     NOT NULL CHECK (version >= 1),
  hash               text        NOT NULL CHECK (hash ~ '^[0-9a-f]{64}$'),
  type               text        NOT NULL,
  title              text        NOT NULL,
  item               jsonb,                  -- null once purged
  built              jsonb,                  -- null once pruned (3.12) or purged
  upload_id          text        NOT NULL,
  source             text        NOT NULL CHECK (source IN ('bundle', 'editor', 'rollback', 'recheck')),
  rolled_back_from   integer,
  warnings           jsonb       NOT NULL DEFAULT '[]',
  gates_version      integer     NOT NULL,
  created_by_id      text        NOT NULL,
  created_by_name    text        NOT NULL,
  created_at         timestamptz NOT NULL DEFAULT now(),
  replaced_at        timestamptz,            -- a same-version draft replaced before it was published
  first_published_at timestamptz,
  review_state       text        NOT NULL DEFAULT 'unreviewed' CHECK (review_state IN ('unreviewed', 'approved', 'changes')),
  reviewed_by_id     text,
  reviewed_by_name   text,
  reviewed_at        timestamptz,
  review_note        text        CHECK (review_note IS NULL OR length(review_note) <= 2000),
  purged_at          timestamptz,
  PRIMARY KEY (org_id, namespace, slug, version, hash),
  FOREIGN KEY (org_id, upload_id) REFERENCES content_uploads (org_id, id),
  CHECK ((item IS NULL) = (purged_at IS NOT NULL)),
  CHECK ((review_state = 'unreviewed') = (reviewed_at IS NULL))
);
CREATE INDEX content_versions_item_idx ON content_versions (org_id, namespace, slug, created_at DESC);
-- AMENDED (F4-A10): a second INSERT adds the published version for items where
-- (published_version, published_hash) IS DISTINCT FROM (version, hash), taken from content_upload_items. See PLAN P10.
-- History starts here: each item's current version is its first row (earlier versions were overwritten before 0075 kept them).
INSERT INTO content_versions (org_id, namespace, slug, version, hash, type, title, item, built, upload_id, source, warnings,
                              gates_version, created_by_id, created_by_name, created_at, first_published_at)
SELECT c.org_id, c.namespace, c.slug, c.version, c.hash, c.type, c.title, c.item, c.built, c.upload_id, 'bundle', c.warnings,
       1, u.created_by_id, u.created_by_name, c.updated_at, CASE WHEN c.state = 'published' THEN c.published_at END
  FROM content_items c JOIN content_uploads u ON u.org_id = c.org_id AND u.id = c.upload_id;

-- 4. Two-person approval (ADMIN-PANEL §1 "4-eyes"), first used for content removal and image blocking.
CREATE TABLE staff_approvals (
  org_id            text        NOT NULL REFERENCES organisations (id),
  id                text        NOT NULL,
  action            text        NOT NULL CHECK (action IN ('content.purge', 'media.block')),
  target            text        NOT NULL CHECK (length(target) BETWEEN 1 AND 300),
  reason            text        NOT NULL CHECK (length(reason) BETWEEN 10 AND 1000),
  detail            jsonb       NOT NULL DEFAULT '{}',
  requested_by_id   text        NOT NULL,
  requested_by_name text        NOT NULL,
  requested_at      timestamptz NOT NULL DEFAULT now(),
  expires_at        timestamptz NOT NULL,
  decision          text        CHECK (decision IN ('approved', 'declined', 'withdrawn')),
  decided_by_id     text,
  decided_by_name   text,
  decided_at        timestamptz,
  done_at           timestamptz,
  PRIMARY KEY (org_id, id),
  CHECK (decision IS NULL OR decision = 'withdrawn' OR decided_by_id <> requested_by_id),
  CHECK ((decision IS NULL) = (decided_at IS NULL))
);
CREATE UNIQUE INDEX staff_approvals_open_idx ON staff_approvals (org_id, action, target) WHERE decision IS NULL;

-- 5. Guards in the database, under whatever the app does:
--    a draft that was never published may be deleted; nothing ever published may be;
--    a purge needs an approved, unused, unexpired request from someone else.
-- AMENDED (F4-A9): add SET search_path = '' and write public.staff_approvals inside the body.
CREATE FUNCTION content_items_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    IF OLD.published_version IS NOT NULL THEN
      RAISE EXCEPTION 'a published content item is retired, never deleted' USING ERRCODE = 'restrict_violation';
    END IF;
    RETURN OLD;
  END IF;
  IF NEW.purged_at IS NOT NULL AND OLD.purged_at IS NULL AND NOT EXISTS (
       SELECT 1 FROM staff_approvals a
        WHERE a.org_id = NEW.org_id AND a.id = NEW.purge_approval_id AND a.action = 'content.purge'
          AND a.target = NEW.namespace || ':' || NEW.slug AND a.decision = 'approved'
          AND a.done_at IS NULL AND a.expires_at > now()) THEN
    RAISE EXCEPTION 'a purge needs an approved request' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER content_items_guard BEFORE UPDATE OF purged_at OR DELETE ON content_items
  FOR EACH ROW EXECUTE FUNCTION content_items_guard();

-- (S9) 6. The media library over question_media: names, alt text in each language, uses.
CREATE TABLE content_media (
  org_id              text        NOT NULL REFERENCES organisations (id),
  sha256              char(64)    NOT NULL,
  name                text        NOT NULL CHECK (length(name) BETWEEN 1 AND 200),
  alt                 jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(alt) = 'object'),  -- {"en": "...", "hi-Latn": "..."}
  mime                text        NOT NULL,
  bytes               integer     NOT NULL CHECK (bytes BETWEEN 1 AND 2000000),
  width               integer     CHECK (width IS NULL OR width BETWEEN 1 AND 10000),
  height              integer     CHECK (height IS NULL OR height BETWEEN 1 AND 10000),
  uploaded_by_id      text        NOT NULL,
  uploaded_by_name    text        NOT NULL,
  created_at          timestamptz NOT NULL DEFAULT now(),
  retired_at          timestamptz,                 -- hidden from the picker; existing uses keep working
  blocked_at          timestamptz,                 -- (S10) no longer served at all: 4-eyes
  blocked_approval_id text,
  PRIMARY KEY (org_id, sha256),
  FOREIGN KEY (org_id, sha256) REFERENCES question_media (org_id, sha256)
);
CREATE TABLE content_media_uses (
  org_id    text     NOT NULL REFERENCES organisations (id),
  sha256    char(64) NOT NULL,
  namespace text     NOT NULL CHECK (namespace IN ('problem', 'lesson')),
  slug      text     NOT NULL,
  version   integer  NOT NULL,
  PRIMARY KEY (org_id, sha256, namespace, slug, version)
);
-- (S10) A blocked picture is not served: replace question_media_by_hash to skip it.
-- CREATE OR REPLACE FUNCTION question_media_by_hash(wanted char(64)) ... WHERE q.sha256 = wanted
--   AND NOT EXISTS (SELECT 1 FROM content_media m WHERE m.org_id = q.org_id AND m.sha256 = q.sha256 AND m.blocked_at IS NOT NULL)

-- RLS on every new table, exactly as 0075 (tenant_isolation RESTRICTIVE + <t>_staff), in the same DO block.
GRANT SELECT, INSERT, UPDATE ON content_versions, staff_approvals, content_media TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON content_media_uses TO parikshaa_app;
GRANT DELETE ON content_items TO parikshaa_app;   -- guarded by content_items_guard
```

**Search** is `lower(title) LIKE` / `slug LIKE` with `%` and `_` escaped, plus exact `topics @> ARRAY[...]`. With
about 5,000–10,000 rows per org, this needs no `pg_trgm` (pglite tests would need the extension). Full-text search
over editorials is out of scope (Q8).

### 3.5 Store (`packages/store/src/content-store.ts`, extended)

| Method | What |
|---|---|
| `catalog(orgId, filter, cursor?, limit = 50)` | One CTE: `content_items` rows **UNION ALL** hand-made rows (`practice_problems` / `prep_lessons` whose id is not any `content_items.problem_id`, `lesson_id` or `children` value, read with `jsonb_each_text`). Type is mapped from `question.kind` (+ `language = 'sql'`). Places of hand-made rows come from `prep_items → prep_modules → prep_tracks`, and source is `starter` (slug in a starter pack, passed in from `content/packs.ts`), `bank` (`from_bank`) or `console`. Filter: `type[]`, `track`, `module`, `level[]`, `tier`, `state[]`, `source[]`, `lang` (F1's `languages`), `q`. Keyset pagination on `(updated_at DESC, namespace, slug)` (cursor = base64 of the three). The `item` and `built` columns are never selected |
| `counts(orgId)` | By state and by type, for the figure strip |
| `managed(orgId, problemIds)` | Which problem and lesson ids an upload owns (guards PATCH/PUT, 3.1.2) |
| `detail(orgId, ns, slug)` | `ContentItem` + lifecycle + the current version's report (`content_upload_items` by `upload_id` + slug) + a waiting upload item, if any |
| `versions(orgId, ns, slug)` / `version(orgId, ns, slug, version, hash)` | History list without `item` / one version with `item` |
| `#keep` (extended) | As today, plus: write a `content_versions` row (set `replaced_at` on the replaced same-version row), the filter columns, `source`, `edited_by_*`, `gates_version`, `content_media_uses`. Refuse with `version` gate "changed while you edited it: reload" when `base_version/base_hash` do not match the current item. A `recheck` with the same hash **refreshes** `built`, `warnings` and `gates_version` instead of skipping |
| `markPublished` (extended) | Also sets `live = true`, clears `unpublished_*`, sets `first_published_at` on the version, and prunes `built` (3.12) |
| `setLive(orgId, key, live, by, reason?)` | Unpublish/republish: updates `content_items` + the projection's `published` (problem, lesson and every `children` id) in **one transaction**. Refused if retired |
| `retire` / `restore` | Retire: `live = false`, projection `published = false`, delete its `prep_items` rows (and its hands-on children's). Restore: back to Unpublished; placement comes back on the next publish or republish |
| `discardDraft(orgId, key, expect)` | Never published: `DELETE` (allowed by the guard). Published with vN waiting: copy the published version back from `content_versions` (`item`, `built`, `hash`, `version`) and mark vN `replaced_at` |
| `traces(orgId, problemIds, lessonIds)` | Counts in `practice_submissions`, `prep_lessons_done`, `prep_saved`, `prep_notes` (`ref_kind`/`ref_id`), `prep_code_shares`, `class_lab_signoffs`, `prep_company_reports`, `practice_comments`, plus future `prep_potd` days and scheduled or running `contests` |
| `review(orgId, key, version, hash, decision, by, note)` | Sets the version's `review_state` |
| `requestApproval` / `decideApproval` / `openApprovals` / `markApprovalDone` | `staff_approvals` |
| `purge(orgId, key, approvalId)` | Sets `purged_at` + `purge_approval_id` (the guard checks it), redacts the projection (3.9), nulls `item`/`built` on every version, and marks the approval done |
| Media (S9) | `addMedia`, `listMedia(q, cursor)`, `updateMedia(alt, name, retired)`, `mediaUses(sha)`, `blockMedia(approvalId)` |

`prep-store.ts` / `practice-store.ts` gain `setPublished(orgId, ids[], published)` (one UPDATE each) and
`redactProblem(orgId, id)` / `redactLesson(orgId, id)`.

### 3.6 Service (`packages/api/src/content-manager.ts`, new)

`ContentManager` wraps `ContentStore`, `PracticeStore`, `PrepStore` and `ContentUploads`. Refactors that keep
behaviour the same:

- `ContentUploads.upload()` is split into `readBundle()` + `intake(actor, {source, manifest, items, fileName, bytes,
  base?})`, so bundles and editor changes share gates 1–2, duplicate, version and `createUpload`.
- `SiteWriter` moves to `packages/api/src/content-site.ts`. `publish` gains `publishCurrent(actor, key, expect)`:
  publish what is kept under a slug now, from any source. The old `publish(upload, only?)` stays for Bulk upload and
  calls into it.
- The console's `GATE_WORDS`, `TYPE_WORDS`, the report list and the polling move from `BulkUpload.tsx` into
  `packages/console/src/components/content-shared.tsx` (`GateReport`, `useUploadProgress`, `contentStateOf`), which
  both screens import.

Methods: `list`, `summary`, `detail`, `check(item)` (gates 1–2 + duplicate + standing, nothing stored), `create`,
`saveDraft`, `discardDraft`, `publish`, `unpublish`, `republish`, `rollback`, `review`, `retire`, `restore`,
`requestPurge`, `decide`, `bulk`, `export`, `tests`, `preview`, `activity`, `media*`. Errors are `PracticeError` with
new codes `changed` (409), `managed_by_content` (409), `review_needed` (409), `checks_outdated` (409), `in_use`
(409: contest or POTD), `busy` (429), `slug_fixed` / `type_fixed` (422) and `same_person` (403: approving your own
request).

### 3.7 API routes and permissions

> **Amended (F4-A1, A3, A5, A8, A15):** item detail, version JSON, tests, activity and export are person-only; export
> needs `content:export`; every publish path requires `expect`; the legacy write routes move in P06 and answer 409
> `managed_by_content` from P10; limits as F4-A15.

All routes are under `/practice-admin/content`, tag **"Content (staff)"**, with zod schemas in a new
`packages/api/src/content-manager-routes.ts` registered beside `registerContentRoutes` (`server.ts:1393`). After
each slice, run `npm run openapi`. `:namespace` is `problem|lesson`, and `:slug` must match the slug regex. Every
write takes `expect: {version, hash}` and every learner-facing write takes `reason` (10–500 characters).

| Route | What | Permission | Refusals |
|---|---|---|---|
| `GET /items?type&track&module&level&tier&state&source&lang&q&cursor&limit` | Catalog rows: key, type, title, version, `publishedVersion`, label, tier, level, difficulty, places, topics, languages, source, `updatedAt`, `editedBy`, warning count, waiting upload, and `submissions`/`solvedBy` for the page's problem ids only | `content:read` | 400 bad cursor |
| `GET /items/summary` | Counts by state and type | `content:read` | |
| `GET /items/:namespace/:slug` | Detail: full `item` JSON, report, lifecycle, places, children, traces, review state, waiting upload | `content:read` | 404 |
| `GET /items/:namespace/:slug/versions` | History (no `item`) | `content:read` | 404 |
| `GET /items/:namespace/:slug/versions/:version?hash=` | One version's `item` (for diff and rollback) | `content:read` | 404, 410 purged |
| `GET /items/:namespace/:slug/tests?version&group&cursor` | Tests from `built`: group, id, hidden, input/expected sizes, first 2 KB of each | `content:read` | 404, 410 pruned ("re-run checks to see tests") |
| `GET /items/:namespace/:slug/preview?version&hash` | The projection (`project()`) of that version, as Learn will show it | `content:read` | 404, 422 none (project/HLD) |
| `GET /items/:namespace/:slug/activity` | `audit_log` rows with `target = content:<ns>:<slug>` (uses the new index) | `content:read` | |
| `POST /check` `{item}` (≤ 4 MiB) | Gates 1–2, duplicate, standing; stores nothing; problems with JSON pointers | `content:edit` | 413, 422 |
| `POST /items` `{item}` | New item → one-item upload (`editor`) → 201 upload detail; the client polls the existing `GET /uploads/:id` | `content:edit` | 409 `slug_taken`, 413, 422, 429 `busy` |
| `PUT /items/:namespace/:slug/draft` `{item, expect}` | Edit → 202 upload detail | `content:edit` | 409 `changed`, 422 `slug_fixed`/`type_fixed`, 413, 429 |
| `DELETE /items/:namespace/:slug/draft` `{expect}` | Discard a never-published draft, or the waiting vN | `content:edit` | 409 `changed` |
| `POST /items/:namespace/:slug/publish` `{expect, note?}` | Publish the current version | `content:publish` | 409 `changed`, `review_needed`, `checks_outdated`; 422 project/HLD |
| `POST /items/:namespace/:slug/unpublish` `{expect, reason}` | Hide now (projection + children) | `content:publish` | 409 retired |
| `POST /items/:namespace/:slug/republish` `{expect}` | Show the published version again; placement restored | `content:publish` | 409 |
| `POST /items/:namespace/:slug/rollback` `{to: {version, hash}, publish: boolean, reason}` | New version = that content (3.12); with `publish`, published at once | `content:edit` (+ `content:publish` if `publish`) | 409 `changed`, 410 purged |
| `POST /items/:namespace/:slug/review` `{version, hash, decision: approve\|changes, note?}` | Review a version | `content:review` | 409 `changed` |
| `POST /items/:namespace/:slug/retire` `{expect, reason}` | Soft delete (3.9) | `content:delete` | 409 `in_use` (lists contest and POTD days) |
| `POST /items/:namespace/:slug/restore` | Retired → Unpublished | `content:delete` | |
| `POST /items/:namespace/:slug/removal` `{reason}` | Ask for a purge → `staff_approvals` (expires in 7 days) | `content:delete` | 409 not retired, 409 open request |
| `GET /practice-admin/approvals?state=open` | Waiting requests | `content:read` | |
| `POST /practice-admin/approvals/:id/decision` `{decision: approve\|decline\|withdraw}` | Approve runs the purge or block; withdraw only by the requester | the action's permission (`content:delete`) **and** a different person | 403 `same_person`, 409 expired or decided |
| `POST /bulk` `{action, items: [{namespace, slug, expect?}] ≤ 600, reason?}` | `publish`, `unpublish`, `republish`, `retire`, `recheck` → `{done[], refused[{key, message}]}` (the shape the existing publish route uses) | each action's own | 400, 413 |
| `POST /export` `{items ≤ 600}` | A single-file bundle (`parikshaa.content/bundle@1`) of the current versions, for the team's source files | `content:edit` (exports carry solutions) | 413 |
| `GET /media?q&cursor` · `POST /media` `{name, image (base64), alt}` · `PATCH /media/:sha256` `{name?, alt?, retired?}` · `GET /media/:sha256/uses` · `POST /media/:sha256/block` `{reason}` | Media manager (S9/S10); `POST` calls `QuestionMedia.add` (same sniffing, 2 MB, no SVG), then `content_media` | read `content:read`; write `content:edit`; block → approval | 413, 422 `not_an_image` |

Changed routes:

- `POST /practice-admin/content/uploads` and `/publish` move from `exam:write` to `content:edit` /
  `content:publish`. `GET …/uploads[/:id]` moves from `exam:read_key` to `content:read`.
- `PATCH /practice-admin/problems/:id` and `PUT /practice-admin/lessons/:id` answer **409 `managed_by_content`**
  for an id the uploads own ("This came from a content upload: edit it in Content"). Every other field and route is
  unchanged.
- `POST /media` (bank) stays on `exam:write` for exams. The content media route is its own.

**Audit actions** (one entry per item, `target = content:<ns>:<slug>`; detail `{version, hash, from?: {version,
hash}, reason?, upload?}`; bulk calls also write one summary entry with counts). Words for each go in console
`Home.tsx` `ACTIONS`:

`practice.content_created`, `practice.content_edited` (a draft was saved: the gates passed), `practice.content_draft_discarded`,
`practice.content_published` (exists; now per item as well), `practice.content_unpublished`, `practice.content_republished`,
`practice.content_rolled_back`, `practice.content_reviewed`, `practice.content_retired`, `practice.content_restored`,
`practice.content_removal_requested`, `practice.content_removal_decided`, `practice.content_purged`, `practice.content_rechecked`,
`practice.content_exported`, `practice.content_bulk`, `practice.media_uploaded`, `practice.media_changed`,
`practice.media_retired`, `practice.media_blocked`.

### 3.8 Permissions and roles

> **Amended (F4-A2, F4-A3):** add `content:export` (person only); `content:publish`, `content:review`,
> `content:delete` and `content:export` need a user with TOTP; the API key column is limited to upload, own upload
> reports, `/check` and draft saves.

There are new permissions in `staff-auth.ts`: `content:read`, `content:edit`, `content:review`,
`content:publish` and `content:delete`. Two roles are added: **Content editor** and **Content reviewer**. They map
to ADMIN-PANEL §1's "Editor" and "Reviewer". The existing `reviewer` is an exam marker and does not gain publish
rights.

| Permission | owner | author | reviewer (exams) | content_editor (new) | content_reviewer (new) | viewer, invigilator, recruiter, hiring_manager | API key |
|---|---|---|---|---|---|---|---|
| `content:read` (keys and solutions included) | ✓ | ✓ | ✓ (had `exam:read_key`) | ✓ | ✓ | – | author, content_editor |
| `content:edit` (upload, drafts, media, export) | ✓ | ✓ | – | ✓ | – | – | author, content_editor |
| `content:review` | ✓ | – | – | – | ✓ | – | never (person only) |
| `content:publish` (publish, unpublish, republish, rollback-publish) | ✓ | – (Q1) | – | – | ✓ | – | never |
| `content:delete` (retire, restore, ask for or approve a purge) | ✓ | – | – | – | ✓ | – | never |

- `can()` gains `content:review`, `content:publish` and `content:delete` in its person-only list, next to
  `attempt:void`. Two of them, `content:publish` and `content:delete`, also join `UNTIL_VERIFIED`, because they
  reach learners.
- A **recruiter loses** the ability to upload or publish Learn content that `exam:write` gives today. This is
  deliberate, and it gets a regression test.
- **Self-publish:** `SELF_PUBLISH_ALLOWED = true` (in `content-manager.ts`, waiting on the owner, the same pattern as
  `NEW_TRACK_PUBLISHED`). When it is false, a person cannot publish or approve a premium version they created.
- Console: the `Content` nav item needs `content:read`. Buttons are wrapped in `Gate`. Without the permission, a
  button shows a lock and "Needs: Content reviewer or Owner" (DESIGN-SYSTEM §1 "Gate: taala + kaun kar sakta"). The
  Staff panel role picker (`Admin.tsx`) lists the two new roles with one-line descriptions.

### 3.9 Delete rules (the rule for items learners already attempted)

"Learner traces" means any row in `traces()` (3.5). "Scheduled" means a future `prep_potd` day or a contest that has
not ended.

| Item is… | Action offered | Who | What happens | Undo |
|---|---|---|---|---|
| A draft, never published | **Discard draft** | `content:edit` | `content_items` row deleted (the DB guard allows only this), versions kept with `replaced_at`, audit | Upload or create again |
| Published, with vN waiting | **Discard vN** | `content:edit` | Current goes back to the published version from `content_versions` | Roll back to vN |
| Published (live or unpublished), with any traces or none | **Retire** (soft delete), reason required | `content:delete` | `live = false`; projection and children `published = false`; removed from tracks (`prep_items`); slug stays reserved; learners keep their submissions, notes, saved lists, coins and streaks; their history shows the title with "retired" | **Restore** |
| Scheduled in POTD or a contest | Retire **refused** 409 `in_use`, listing the days and contests | | Move the POTD day or change the contest first | |
| Retired | **Request removal** (purge), reason ≥ 10 characters | `content:delete`, then **a second person** with `content:delete` approves within 7 days | Content redacted: every version's `item`/`built` is nulled; the projection is rewritten to a tombstone (`title` "Removed item", stem/editorial/hint replaced by "This item was removed by the site.", tests emptied, `published = false`). **Rows are never deleted**, because FKs from learner tables and `practice_problems` have no DELETE grant. The slug stays taken. Metadata (who, when, version, hash, reason) and audit remain | None (that is the point: a copyright or originality takedown) |
| Hand-made (not versioned) | Unpublish, Republish, Retire | as above | Same projection effects; no versions to purge (purge = tombstone of the projection only) | Restore |

Unpublish (not retire) **keeps** the item's place in its tracks, so republish restores it in place. The Learn track
and sheet views must skip items a learner cannot read. This is tested in S4 (`prep.ts` track view), because today
`PrepStore.tracks` returns item ids whether or not they are published.

### 3.10 Review and publish rules (F6 review rule in code)

- Each version has a `review_state` (`unreviewed`, `approved`, or `changes` with a note). A reviewer reads the
  Preview and Tests, then Approves or Requests changes. Requesting changes notifies nobody yet; it shows in the list
  filter "Needs changes".
- **Publish is refused (409 `review_needed`)** when the version is `premium` and not approved, or when it is a
  `public` version that the **sample** picked and not approved. The sample is deterministic: `sha256(upload_id +
  slug)` mod 10 = 0, plus every item of an author's first bundle, plus every item whose `placement` is the A2Z path
  (`REVIEW_FULL_TRACKS`, owner Q3). The console marks sampled items "Review: sampled".
- When one person holds both permissions (the owner today), the button is **Approve and publish**. It writes both
  audit entries.
- Publish is also refused when `gates_version < GATES_VERSION` (409 `checks_outdated`: "the checks changed since this
  draft was checked; re-run checks"), when the item is retired, or when `expect` does not match.

### 3.11 UI (console)

All screens are built from `packages/console/src/components/kit.tsx` + `@parikshaa/brand/ui` + `@parikshaa/brand/kit`,
the tokens in `packages/brand/src/tokens.css` and the console `.tabs`, `.pill`, `.card`, `.bar` and `table` styles.
**No Tailwind, no shadcn.** Every string goes through the console language layer (`language.ts`, `hindi.ts`).

**Kit additions** (`kit.tsx`, ported from mock `akit.tsx` and tested in `kit.test.tsx` with axe):

- `Toolbar` (a labelled search input, labelled filter `<select>`s, a right slot)
- `useSelection` + `BulkBar` (tri-state header checkbox with `aria-checked="mixed"`, "N selected", actions, Clear)
- `Pager` (cursor Previous/Next, "Showing 1–50")
- `Gate` (lock icon + who can; `label` required on icon-only buttons)
- `ReasonDialog` (brand `Dialog`; a required reason, what will happen and who it affects)
- `FourEyes` (request and approve panel; Approve hidden for the requester)

**Nav:** a new item `{ view: { name: "content" }, label: "Content", permission: "content:read", group: "assess", icon:
FileStack }` in `App.tsx`, plus a view `{ name: "content-item"; namespace; slug }` and `SECTION_OF` entries. It loads
lazily: `Content.tsx`, with the item page `ContentItem.tsx` and the editor `ContentEditor.tsx` as their own chunks,
and `ContentMedia.tsx` the same. Practice → Bulk upload stays as it is and also opens from Content's tabs, using the
same component. Practice → Problems and Lessons show **"Managed in Content · Open"** instead of Edit on managed
rows.

**Content page** (`PageFrame` title "Content", note "Every problem, quiz and lesson on your practice site"):

- `FigureStrip`: Total · Live · Drafts waiting · Unpublished · Retired · Needs review. Each figure is a button that
  sets the state filter.
- Tabs: **Items** | **Bulk upload** | **Media** | **Approvals** (with a count badge).
- Items tab: `Toolbar` (search "Title or address"; Type, Track, Module (depends on track), Level, Tier, State,
  Language (F1), Source) → table with columns ☐ · Item (title link, slug mono, chips "AI draft" / "Not versioned") ·
  Type · Level · Tier · State badge · Ver (`v4 · live v3`) · Solved by · Updated (`ago()`, by) · ⋯ `RowMenu` (Open,
  Preview on Learn (live only), Duplicate, Export JSON, Unpublish…, Retire…). The filter state lives in the URL hash
  so a link can be shared.
- Phone (≤ 860 px): each row becomes a labelled card (`td::before` `data-label`, DESIGN-SYSTEM §7), with 40 px touch
  targets.
- The five states (DESIGN-SYSTEM §9): first time (`EmptyState`: "No content yet", with Upload a bundle and New
  item), no match ("No item matches these filters", Clear filters), loading (`SkeletonRows columns={9}`), error
  (`Banner`: what failed, "nothing was changed", Try again), and checking (rows with a waiting upload show the live
  "Checking" badge and refresh every 2 s while visible).

**Item page** (`ContentItem.tsx`): `PageFrame` with `PageStatus` (state badge), `PageMeta` (type · tier · level ·
`slug` mono · `v4 · live v3` · edited by and when), and `PageActions`. The primary action depends on state: Publish vN /
Republish / Restore. Next to it are Edit and ⋯ (Duplicate, Export JSON, Roll back…, Unpublish…, Retire…, Request
removal…). Banners: "v4 is waiting: published v3 is what learners see"; "Checks changed since this draft: Re-run
checks"; "Review needed (premium)". Tabs:

1. **Overview**: `FigureStrip` (Submissions, Solved by, Lessons done, In tracks, Warnings); the current version's gate
   report (shared `GateReport`, the "not checked yet" notes included); places; languages present (F1); visuals
   (F2, small previews); learner traces summary (explains which delete rule applies).
2. **Edit** (`ContentEditor.tsx`): `Seg` **Form | JSON**, both editing one in-memory item object.
   - Form, common fields: Title, Tier, Difficulty + Level (problems), Topics / Patterns / Extra tags (chip inputs),
     Placement rows (Track select from site tracks, Module select or new, Position), Text language, Hints 1–3. Per
     type: DSA/SQL statement, input/output format, constraints, editorial (Markdown textarea + preview toggle); MCQ
     stem, passage, options (add, remove, reorder), correct option, explanation, distractors, images (media picker,
     S9); lesson sections (kind, heading, body, list editor with up/down), quiz items, revision card. A language
     `Seg` (English | Hinglish) edits `translations.hi-Latn` (F1 §3.2). Anything else (tests, solutions,
     generators, limits, visuals) is edited in the JSON tab, with a note saying so.
   - JSON: a monospace `<textarea spellCheck={false} aria-label="Item JSON">`, with **Format** (2-space) and a parse
     error as "line 41, column 7" plus a Go to line button. Switching to Form is blocked while the JSON does not parse.
   - **Check** (calls `POST /check`, about 1 s): problems listed, and each problem is linked to its field when its
     JSON pointer maps to one (`/editorial` → Editorial). **Save draft** (`PUT …/draft`): shows the progress of the
     one-item upload (`useUploadProgress`), then either "Draft v5 saved: every check passed" with **Publish v5**, or
     the failing gates inline. An unsaved-changes guard reuses `App.tsx`'s `editorDirty` / `leaving` pattern.
3. **Preview**: the server projection rendered with `@parikshaa/brand/markdown` `Markdown` (statement, constraints,
   samples, hint 1, editorial behind a "Shown after solving" divider, quiz, hands-on). `[[visual:id]]` shows alt text
   until F2's player lands, then the player. "Open on Learn" for a live item (`?learn_v2=1`).
4. **Tests** (DSA, SQL, lesson hands-on): a coverage table per group (Group · Tests · Minimum (PROBLEM-STANDARD
   §4a by level) · Hidden · Brute held · Largest input · Largest output) with the total against the level minimum
   (L0 15 … L4 50). A group expands to its tests (id, sizes, first 2 KB of input and expected in `<pre tabIndex=0>`).
   This is how a reviewer sees that the item really has basic, edge, corner, hard and long cases (owner's need 7).
5. **Versions**: table vN · hash (8 characters, mono) · source (bundle file name / Console edit / Rollback from v2 /
   Re-check) · by · when · checks (passed, n warnings) · review · live from–to · actions (View, Compare, Roll back to
   this…). **Compare** picks two versions and shows changed JSON paths. Long strings get a line diff, with `+`/`−`
   glyphs and `--tick-soft`/`--red-soft` (colour is never the only cue). The diff is `content-diff.ts` (LCS, capped
   at 2,000 lines a side, then "too large to compare here: Export both").
6. **Activity**: the item's audit entries (who, what, when, reason, version).

**Media tab** (`ContentMedia.tsx`): `DropZone` (several files; PNG/JPEG/GIF/WebP ≤ 2 MB, checked by signature in the
browser for a quick message and again on the server), then a grid of cards (thumbnail `<img alt>`, name, size, width
× height, uses count, alt status per language). A `Drawer` holds the detail: alt text per language (required before
the picture can be used, a gate 2 rule shared with F8), Copy reference, uses (links to items), Retire, and Block
(4-eyes). A picker `Dialog` serves the MCQ `images` field and, once F8 adds renderer support, Markdown fields.

**Bulk bar** (Items tab): the selection is by key, at most 600. "Select all N matching" fetches keys with
`limit=600`. The actions are Publish, Unpublish, Republish, Re-run checks, Export and Retire. Each opens a confirm
dialog that says how many are eligible, how many will be skipped and why. The result shows the done list and the
refused list with messages, using the same `{done, refused}` shape.

**Approvals tab**: waiting requests (what, who, why, when it expires). Approve and Decline are hidden from the
requester, who sees Withdraw instead.

**Budgets** (`bundle-budget.json`, console `dist`): `Content-*.js` 12 KB, `ContentItem-*.js` 12 KB,
`ContentEditor-*.js` 12 KB, `ContentMedia-*.js` 6 KB, `Content-*.css` 3 KB. The console does not ship ajv or the
schemas; checks run on the server.

### 3.12 Gates: what runs, and when they run again

> **Amended (F4-A4):** the fast path is fail-closed: the reuse hash covers the whole item minus the declared text-only
> paths, not an allow-list of gate inputs (PLAN D6). `GATES_VERSION` reaches its launch value (3) before publishing
> opens (PLAN D29), so live items are not re-gated for the TL and mutation gates.

| Event | Gates | Notes |
|---|---|---|
| Edit / New / Duplicate (`editor`) | 1–2 at once, duplicate (own key skipped, as `TextIndex.closest` does), version standing → worker 3–11 → `projectionProblems` → `#keep` | `base_version/base_hash` re-checked at finish, so two editors cannot overwrite each other |
| **Text-only edit, fast path** | 1–2 + text gates (F1's language checks); runner gates **reused** | `GATE_INPUTS[type]` in `content-gates.ts` names what the runner gates read (solutions, starters, generators, validator, test_plan, checker, limits, schema_sql, datasets, solver, options/correct, `code` blocks, hands_on). `built.inputsHash` = hash of those. When the base version's `inputsHash` equals the new one and `gates_version` is current, `built` is copied and the report says "runner checks reused from v4 (code and tests unchanged)". This is the same idea as F1's `built.baseHash`: one mechanism, named once |
| Rollback to vK | 1–2 again (the schema may have tightened); if vK has `built` and current `gates_version`, `built` is reused; otherwise all gates run | New version = vK's item with `version = N+1`; `rolled_back_from = K` |
| Re-run checks (`recheck`) | All gates on the **same** version and hash | `#keep` refreshes `built`/`warnings`/`gates_version` instead of skipping |
| Publish | Projection rebuilt and `validateQuestion` (as today); refuses stale `gates_version`, unmet review, retired, or `expect` mismatch | |
| `GATES_VERSION` | Constant in `content-gates.ts`, raised when a gate becomes stricter (for example when mutation or the TL gate stops being deferred) | Old drafts then need "Re-run checks" before publish. Live items are not touched |

**Pruning `built`** (DSA tests can be MBs): `built` is kept on the current version, the published version and the two
most recently published before it. Older versions lose `built` at `markPublished`, and a rollback to them re-runs the
gates. The deferred gates (mutation, TL, variants 2..n, project and LLD runner gates) stay deferred and listed as
"not checked yet", exactly as now.

---

## 4. Security considerations

1. **Least privilege.** Five `content:*` permissions replace one shared write permission. Recruiters and API keys can
   no longer publish. Review, publish and delete are person-only. Publish and delete wait for a verified email
   (`UNTIL_VERIFIED`), and staff 2FA rules apply as today.
2. **Tenant isolation.** Every new table gets `tenant_isolation` RESTRICTIVE + a staff policy and no learner policy,
   so a learner scope reads nothing, including drafts, keys, solutions, history and approvals. Store tests prove that
   another org and a learner read 0 rows. The catalog CTE runs in the staff scope, so RLS applies to every branch of
   the UNION.
3. **Defence in depth in the database.** The `content_items_guard` trigger forbids deleting anything that was ever
   published, and forbids a purge without an approved, unexpired, unused request decided by someone else.
   `staff_approvals` CHECKs that the decider is not the requester. `practice_problems` keeps having no DELETE grant.
   `audit_log` stays append-only.
4. **No lost or silent changes.** `expect {version, hash}` on every write, `base_version/base_hash` at finish, one
   transaction for each lifecycle change (item + projection + children), and the "replaces a console edit" warning
   on uploads.
5. **Learner data is never destroyed by content work.** Retire and purge leave submissions, notes, saved lists,
   lessons done, coins and contest history. Purge redacts content; it never cascades.
6. **Untrusted input.** Item JSON is limited to 4 MiB on `/check`, `/items` and `/draft` (route `bodyLimit`). It is
   parsed with `JSON.parse` and validated by the existing ajv schemas (`allErrors` messages capped by
   `MAX_SCHEMA_MESSAGES`). Item objects are never merged with `Object.assign` or spread into server objects
   (`__proto__` keys stay inert). The runner sandbox is unchanged. Editor checks are capped at 50 waiting items per
   org (429 `busy`) so nobody can flood the judge queue, and they share the existing one-slot `practice` lane.
7. **XSS.** Previews use `@parikshaa/brand/markdown`, which never produces HTML (every piece is a React element;
   links are http(s) only). The JSON editor is a plain textarea. Image `alt` is text. The console's CSP is
   unchanged.
8. **Media.** The existing sniffing (PNG/JPEG/GIF/WebP only, **never SVG**), 2 MB limit, `nosniff`,
   `CSP default-src 'none'` and immutable caching are reused. Block (4-eyes) stops serving a picture through
   `question_media_by_hash`, for takedowns. Retire only hides it from the picker, because published history still
   uses it.
9. **Exfiltration.** Export (whole items with solutions and keys) needs `content:edit`, is capped at 600 items, and is
   audited with the count and keys. `GET /tests` returns 2 KB previews only.
10. **Audit completeness.** One entry per item and per bulk call, a reason wherever learners are affected, and
    before/after version and hash (the content itself is in `content_versions`, not in the audit). Item content is
    never logged.
11. **Hand edits cannot bypass the gates.** `PATCH /problems/:id` and `PUT /lessons/:id` refuse managed ids, so every
    change to uploaded content passes the same gates.

---

## 5. Tests

| Level | File | What it proves |
|---|---|---|
| Migration | `packages/store/src/migrate.test.ts` | Both migrations apply on a 0075 database with rows. Backfill: `live` matches the projection, filter columns come from `item`, one `content_versions` row per item. The CHECKs refuse `live` without a published version and a retired item that is live |
| Store (pglite, `parikshaa_app`) | `packages/store/src/content-store.test.ts` (extend) | `catalog` for each filter alone and combined; hand-made rows present with the right source and type; a lesson's quiz and hands-on children are not listed as hand-made; keyset pages are stable under inserts; `#keep` writes versions (create, replace, same-version replace sets `replaced_at`) and filter columns; `base_hash` mismatch refuses; `recheck` refreshes; `setLive` cascades to children in one transaction; retire removes `prep_items`; `discardDraft` both cases; **the trigger refuses** DELETE of a published item, a purge without approval, with an expired, declined or used approval, and one where the requester is the decider; RLS: another org and a learner read 0 rows of every new table |
| Roles | `packages/api/src/content-roles.test.ts` (like `hire-roles.test.ts`) | The matrix in 3.8 for every role and API key role; person-only; `UNTIL_VERIFIED`; **a recruiter cannot upload or publish** (regression) |
| Service | `packages/api/src/content-manager.test.ts` (fake runner from `testing/content-fixtures.ts`) | Version set by the server (draft → same, published → +1); slug and type fixed; foreign slug refused; text-only fast path reuses `built` and a code change does not; rollback reuses or re-runs; review rule (premium, sample, first bundle, `SELF_PUBLISH_ALLOWED`); `checks_outdated`; retire refused for POTD and contest with the list; purge redacts the projection and versions, keeps learner rows, and marks the approval done; a bulk call with mixed results; export round-trips (export → upload → skipped, same hash) |
| Routes | `packages/api/src/content-manager-routes.test.ts` (`testing/harness.ts` `wire()`) | Each route: 401/403 per role, 404 other org, 409 `changed`, 413 at 4 MiB + 1, 422, 429; upload → edit → publish → learner API shows the edit; unpublish → learner 404 while the learner's own submission is still listed; republish; `PATCH /problems/:id` → 409 `managed_by_content` for managed and 200 for hand-made; `content-uploads.test.ts` updated for the new permissions; `npm run openapi` diff committed |
| Learn | `packages/api/src/prep.test.ts` / `learn-v2.test.ts` | An unpublished or retired item in a track is skipped on the track, sheet, Aaj and plan views (no broken card); a tombstoned problem shows "Removed item" in the learner's own history |
| Console unit + axe | `Content.test.tsx`, `ContentItem.test.tsx`, `ContentEditor.test.tsx`, `ContentMedia.test.tsx`, `kit.test.tsx` (new kit parts), `content-diff.test.ts` | List: filters change the query and the URL hash, the five states, bulk bar counts, Gate locks for each role. Editor: Form ↔ JSON sync, parse error line and column, a Check problem mapped to its field, save progress → pass/fail, dirty guard. Versions: diff of changed paths and lines. Dialogs require a reason. Approve is hidden for the requester. **axe (WCAG 2.2 A/AA) serious/critical 0 in every state**, light and dark |
| E2E (Chromium, local runner) | `packages/e2e/tests/content-manager.spec.ts` (fixtures from `content-upload.spec.ts`) | Upload the fixture bundle → Content lists 4 drafts → filter by type → open the DSA item → change the editorial in Form → Save → passes (fast path) → Approve and publish → Learn shows the new editorial → unpublish (reason) → Learn 404, the learner's submission still in Mine → republish → roll back to v1 → retire the lesson → its track no longer lists it → request removal as owner → a second staff (content_reviewer) approves → tombstone. Media: upload, alt, see uses |
| Accessibility sweep | `packages/e2e/tests/accessibility.spec.ts` | Opens Content (Items, item page tabs, Media, Approvals) at 1440 and 390, dark and light, English and Hindi: axe serious/critical 0, focus order, 40 px targets on phone |
| Visual | `packages/e2e/visual/screens.visual.ts` | Pages `content` (seeded list), `content-item` (Overview) and `content-editor` (Form), 1440 light and dark; the list also at 390 (`ON_A_PHONE`); baselines made the CI way (handoff: fontconfig and headless shell notes) |
| Checks | root | `npm run check` alone, `npm run build:clients`, `npm run budget`, `npm run lint:css`, `npm run openapi`; `node scripts/content-templates.mjs --check` |

---

## 6. Slices, in build order

Each slice is one PR step. After each: push, update `docs/LEARN-HANDOFF.md`, and update the tracker
(`docs/PREP-TRACKER.md`: the plan row before building, status, "Kahan" and counts in the same PR, then the build log
line).

| # | Slice | Main files | Done when |
|---|---|---|---|
| S0 | **Plan**: tracker "Plan: aage kya banega" row (content manager, ADMIN-PANEL §3.2–3.7, done criteria = this file's §1); handoff task list; this design in `docs/learn/CONTENT-MANAGER.md` | docs only | The owner can see the row; the open questions (§8) are in "Ruka hua kaam" |
| S1 | **Permissions and roles**: `content:*`, two roles, the person-only and `UNTIL_VERIFIED` changes, `NNNN_content_roles.sql`, existing content routes moved to `content:*`, console `can("content:…")` in Practice/Bulk upload, Staff role picker | `staff-auth.ts`, `identity-store.ts`, migration, `content-routes.ts`, `App.tsx`, `Practice.tsx`, `BulkUpload.tsx`, `Admin.tsx`, `content-roles.test.ts` | Matrix test green; recruiter regression test green; existing upload e2e green with owner; openapi regenerated |
| S2 | **History and lifecycle storage**: `NNNN_content_manager.sql` parts 1–5 (versions, lifecycle and filter columns, approvals, guard trigger), `#keep` and `markPublished` extended, the new store methods except media | `migrations/`, `content-store.ts`, `practice-store.ts`, `prep-store.ts`, `migrate.test.ts`, `content-store.test.ts` | Store and migration tests green, including RLS and trigger refusals; no behaviour change seen by Bulk upload |
| S3 | **Read API + Content list**: `GET /items`, `/summary`, `/items/:ns/:slug`, `/versions`, `/preview`, `/activity`; nav item, `Content.tsx` Items tab, `ContentItem.tsx` Overview + Preview (read-only), kit `Toolbar`/`Pager`/`Gate`, `content-shared.tsx` extracted from `BulkUpload.tsx` | `content-manager.ts`, `content-manager-routes.ts`, `server.ts`, `api.ts`, `Content.tsx`, `ContentItem.tsx`, `kit.tsx` | Route tests for reads; console tests + axe; budget entries; the list shows uploaded and hand-made items with every filter |
| S4 | **Lifecycle actions**: unpublish, republish, retire, restore (single item), traces and `in_use` guards, children cascade, Learn skips unreadable track items, `PATCH`/`PUT` 409 `managed_by_content`, "Managed in Content" in Practice, audit words, `ReasonDialog` | `content-manager.ts`, routes, `practice-routes.ts`, `prep-routes.ts`, `prep.ts`, `Practice.tsx`, `PrepAdmin.tsx`, `Home.tsx` | Service, route and Learn tests green; e2e unpublish → learner 404 with history intact |
| S5 | **Edit and add**: `intake()` refactor, `POST /check`, `POST /items`, `PUT/DELETE …/draft`, `base_version/base_hash`, templates script, `ContentEditor.tsx` (Form common fields + JSON + Check + Save + progress + dirty guard), Duplicate | `content-uploads.ts`, `content-manager.ts`, `scripts/content-templates.mjs`, `content/templates.ts`, `ContentEditor.tsx` | Edit → gates → draft; concurrent edit refused 409; templates `--check`; console tests + axe; e2e edit → publish |
| S6 | **Publish from the manager, review, versions, rollback**: `publishCurrent` + `SiteWriter` → `content-site.ts`; review route and rule; `GATES_VERSION`; Versions tab with diff; rollback (reuse `built`); `built` pruning; fast path `GATE_INPUTS`/`inputsHash` | `content-site.ts`, `content-gates.ts`, `content-manager.ts`, `content-diff.ts`, `ContentItem.tsx` | Review rule tests (premium, sample, self-publish flag); rollback e2e; diff tests; text-only edit has no runner call (fake runner counts 0) |
| S7 | **Bulk actions + export**: `POST /bulk`, `POST /export`, `useSelection`/`BulkBar`, result list | routes, `Content.tsx`, `kit.tsx` | Mixed-result bulk tests; export → re-upload skipped; 600 cap; axe |
| S8 | **Tests tab**: `GET /tests`, the coverage table against PROBLEM-STANDARD §4a minimums, test previews | `content-manager.ts`, routes, `ContentItem.tsx` | Route tests (410 pruned); console tests; owner can see group counts for `hostel-water-meter` |
| S9 | **Media manager**: migration part 6, media routes over `QuestionMedia`, `content_media_uses` written at `#keep`, `ContentMedia.tsx`, picker for MCQ `images` (needs `images[].media` in `mcq.schema.json`, shared with F8, then `node scripts/content-schemas.mjs`) | migration, `content-store.ts`, `bank-routes.ts` (shared helper), `ContentMedia.tsx`, schema | Upload, alt, uses and retire tested; SVG and fake-PNG refused; axe |
| S10 | **4-eyes purge and block**: approvals routes, Approvals tab, `FourEyes`, purge redaction, `question_media_by_hash` replaced to skip blocked pictures | `content-manager.ts`, routes, migration part 6b, `Content.tsx` | Trigger and route tests (same person 403, expiry); e2e two-person purge; a blocked picture returns 404 |
| S11 | **Visual baselines + docs**: `screens.visual.ts` pages, accessibility sweep, CONTENT-FORMAT §11/§12 ("Item versions … review state" row now built), ADMIN-PANEL §3.2 status, tracker ✅ with what is still missing | e2e, docs | Baselines approved in CI; tracker row ✅ with tests named |

S1 can ship alone (a security fix). S2 → S3 → S4 give the owner list + unpublish/retire before editing exists. S5 and
S6 together are the "fix a reported item" loop.

---

## 7. Risks

1. **Drift between console edits and the team's source files.** The team's next bundle at an old version is refused.
   Mitigation: Export, the "replaces a console edit" warning, and the editor's source shown in Versions. The
   process (pull before you upload) goes in `docs/content/INSTRUCTIONS.md`.
2. **Runner load.** Every non-text edit re-runs every gate (DSA: five references, generators, brute, wrong solutions:
   minutes). Mitigation: the text-only fast path, one-slot queue, 50-item cap, and the progress UI. A bulk
   "Re-run checks" of 600 DSA items is hours of runner time; the console says so before it starts.
3. **Storage.** `content_versions` copies `item` (KBs) on every version and `built` (up to MBs) on a few. Mitigation:
   pruning, TOAST compression, and Q6 on retention.
4. **Track editor vs placement.** A reorder done in Practice → Tracks is overwritten for an item when a new version
   of it is published (`SiteWriter.#place` moves it to its `placement`). The Tracks tab should warn on managed
   items. A placement editor in Content is the real fix (later).
5. **Learn views that assume every track item is readable.** S4 adds tests; any screen missed shows a hole until
   fixed.
6. **Tombstones are permanent.** A purge cannot be undone, and the slug stays taken. This is intended for takedowns,
   but staff must not use purge as "delete". The UI copy says "Retire is the normal way; removal is for legal or
   originality takedowns."
7. **Role change for authors.** If the owner keeps author without publish (recommended), anyone now publishing with
   an author account must be given Content reviewer before S1 ships.
8. **Migration numbers** may collide with F1/F2/F8; take the next free number at build time and keep the parts
   independent.
9. **Hand-made items stay second-class** (no versions, old editors). Starter packs keep their own path until they
   are re-authored as bundle items (F1 Q8).

---

## 8. Open questions for the owner

1. **Who publishes?** Recommended: Owner and the new Content reviewer only; Author and Content editor edit but do not
   publish. Or should Author keep publishing as today?
2. **Self-publish:** may one person edit *and* publish the same premium version (needed while the owner works
   alone), or must a second person approve premium content once the team has two reviewers
   (`SELF_PUBLISH_ALLOWED`)?
3. **Review rule in code:** enforce F6 as written (premium 100%, public 1 in 10, every item of a new author's first
   bundle, and which tracks count as "A2Z, read in full")? Or warn only?
4. **Recruiters:** confirm that recruiters (Hire) should lose upload and publish rights on Learn content.
5. **Removal (purge):** is the tombstone approach right (content gone, learner history kept, slug never reusable)?
   Is 7 days the right expiry for an approval?
6. **History retention:** keep every version's JSON for ever (recommended; small) and `built` only for the last three
   published (re-run checks to see older tests)?
7. **Console edits vs source files:** should a console edit to an item be allowed at all once the team works from
   files? Or should console edits be limited to text (the fast path) and everything else go through a bundle?
8. **Search:** is title + address + topic search enough for launch, or is search inside statements and editorials
   needed (a bigger index)?
9. **Media:** should a picture ever be deleted from storage (today never), or are block (stop serving) and retire
   (hide) enough?
10. **Hand-made content:** list and manage starter-pack and console-made items here as "Not versioned" (recommended),
    or hide them from Content?

---

## 9. Contract with the other features

- **F1 (bilingual):** the Form's language `Seg` edits `translations.<lang>`; the list's Language filter reads F1's
  `content_items.languages`; F1's L-checks show in the report as warnings; the text-only fast path is the one
  mechanism F1 calls `built.baseHash` (named `inputsHash` here; agree on one name).
- **F2 (dry-run):** Preview and Overview embed F2's player from `packages/brand/src/dryrun.tsx` for `built.visuals`;
  F2's `PATCH /practice-admin/visuals/:id` (hide) is reached from the item page; a rollback carries visuals with
  `built`.
- **F8 (images):** F4 owns the library (`content_media`, uses, alt, retire, block) and the picker. F8 owns
  `images[].media` in the schemas, the gate 2 rule (alt in every language), ZIP images → `/api/media`
  (`MCQ_IMAGES_PASS`), and Markdown image rendering on Learn.
- **Every feature:** new learner-facing state goes through `content_items` + `publishCurrent`, never by writing the
  projection directly, so history, audit and rollback keep working.
