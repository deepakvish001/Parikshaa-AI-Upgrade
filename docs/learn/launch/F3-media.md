# F3: Pictures in Learn content (problem statements, MCQ stems and options, explanations, lessons)

Design for one feature of the Learn launch. Owner, 29 Nov 2026: "ager questions me images ki need ho vo bhi upload
karna", together with "sab kuch learn platform per upload karo database me", "sab secure ho" and "admin panel se
editable manageble". Written from the code on `claude/learn-v2` at `5539435`. No repo file was changed by this doc.

Sibling designs read for alignment (same folder):

- `F1-bilingual.md`: the `translations` mirror. F1 calls this feature "F8" and fixes its contract: alt text per
  language under `translations.<lang>.images[]` (matched by `file`), one shared picture by default, a per-language
  picture only if the owner allows words inside pictures (F1 §9 Q7). This doc follows that contract and extends it to
  the new `media[]` list (matched by `key`).
- `F2-dryrun.md`: dry runs are drawn from data by a React player, not shipped as images ("better than an image
  slider"). So F3 is **not** how dry runs are made. F3 copies F2's shape where it can: a staff-only table of published
  uses with a `locked_with` column, alt as `{"en", "hi-Latn"}`, "hide" for staff, markers that degrade to alt text.
- Migration numbers: F1 plans `0076`, F2 `0077`; F3 takes **`0078`** (or the next free number when it is built).

**Decision in one paragraph.** A picture comes in a ZIP bundle next to the item that uses it (or is uploaded in a new
console tab, Practice → Pictures, and named by its hash). The upload sniffs its bytes, refuses SVG, animations and
anything that is not PNG, JPEG, WebP or a still GIF, caps size and dimensions, and **re-encodes every picture** with
`sharp` (libvips) to WebP, at most 1600 px on the long side, all metadata gone. The bytes go to a new **private
Supabase Storage bucket `learn-media`** through the existing `BlobStore` interface, metadata to Postgres
(`content_media`). Markdown names a picture with `[[img:<key>]]`, like the existing `[[visual:<id>]]`; alt text is a
structured field, required in English and Hinglish. Pictures are served same-origin at
`/api/learn-media/<sha256>.webp`: the URL never changes for the same bytes, so it is cached for a year. A picture in a
**public** item's statement or lesson is open to anyone with the URL and cached at Vercel's CDN; every other picture
(editorial, premium, draft) needs an **HMAC-signed URL with a 6–12 hour expiry**, minted by the API only after it has
applied the same lock that hides the text. Uses are tracked per published item; a picture nothing uses for 30 days is
deleted by the existing hourly sweep.

## Review amendments (29 Nov 2026)

After the security and feasibility review, the integrated plan (`PLAN.md`, same folder) changed parts of this design.
Where this section or PLAN.md differs from the text below, they win. Slice names (P05, P11, P13, P18, P20b, P23, …)
are PLAN.md's.

- **F3-A1 (VS2) Lesson pictures are never open.** The Plus lock of a lesson comes from its module position against
  `freeModules` (`prep.ts` `#locked`), which the owner, a reorder or a per-track override can move at any time, not
  from the item's `tier`. So `content_media_open()` serves only `statement` uses of **problems** that are published,
  public and not lesson children, and not blocked; lesson pictures always get **signed** URLs, minted after `#locked`.
  M12 becomes an **error**, and publish refuses a premium lesson inside the free modules or a public lesson after them
  (409 `placement_tier`). In the §3.5 lock table, "`lesson`, public tier → open" becomes "signed, when the lesson is
  not locked". Tests: after changing `freeModules`, and after a track reorder, a locked lesson's picture is 404 on the
  open route and gets no URL in the lesson view.
- **F3-A2 (VS3) Lesson children.** A lesson's quiz MCQs and hands-on tasks carry `parent_lesson_id` (PLAN P08c) and take
  the lesson's lock on every route. Their pictures are `lesson`-locked uses, never open. In §3.5, "lesson quiz stems
  and options, hands-on task → `statement`" becomes "→ `lesson`".
- **F3-A3 (VS4) One publish transaction.** `replaceUses(tx, …)` runs inside the item's publish transaction
  (`content-site.ts`); a failure leaves the previous version, its `published` flag and its old use rows unchanged.
- **F3-A4 (VS7) Verify bytes.** After every bucket read, the API checks `sha256(bytes)` against the key's sha before
  the LRU or the CDN can keep it; a mismatch answers 404 `no-store` and logs an alert. Rotating the leaked Supabase
  secret keys (PLAN O28) is a precondition for the staging deploy of the storage slice; later, a Storage key scoped to
  the buckets.
- **F3-A5 (VS9, VS10) Caching and takedown.** Open answers: `Cache-Control: public, max-age=3600`,
  `Vercel-CDN-Cache-Control: max-age=86400, stale-while-revalidate=600`, `ETag` + 304, cache tag
  `Vercel-Cache-Tag: lm-<sha>` (header name confirmed on staging); no `immutable`. Hide, unpublish, retire, block and a
  re-publish that drops a use call the CDN purge-by-tag API (`media-purge.ts`, audited `practice.media_purged`, alert on
  failure). Signed URLs use a separate path, `/api/learn-media/s/<sha>.webp?e&u&s`, which only the generic uncached
  `/api` rule matches; signed answers and every 404 also send `CDN-Cache-Control: no-store` and
  `Vercel-CDN-Cache-Control: no-store`. The open path answers 404 `no-store` to any query string. This replaces the
  one-year cache and "query string passes through" in §3.6.
- **F3-A6 (VS11) LRU holds bytes only.** The open check (or signature check) and the `blocked_at` check run on every
  request; a decision cache of at most 30 s is allowed if it is flushed by hide, block, unpublish and free-module
  changes. Test: fetch, hide the use, fetch again → 404 although the bytes are in the LRU.
- **F3-A7 (VS12) Takedown that sticks.** M10 refuses a blocked or retired picture named by `media: <sha>`. A block
  writes `content_media_blocklist (org_id, source_sha256, approval_id, blocked_at)`, and intake rule **M2b** refuses a
  source on it ("this picture was taken down"). `question_media_by_hash` is replaced (migration `0082`) to skip shas
  blocked in `content_media`. A purge empties `content_versions.media` of the item and trashes objects nothing else
  uses. (A one-pixel edit is not caught; perceptual hashing is listed under "Later".)
- **F3-A8 (VS14, VF19) Decoding sandboxed, off the request path.** `normaliseImage()` runs in a child process
  (`content-media-worker.ts`) started with an **empty environment**, `ulimit -v 786432 -t 15`, bytes on stdin/stdout,
  SIGKILL on timeout; one encode at a time per org; ≤ 600 megapixels per bundle. Intake only checks headers (M1–M5) and
  hashes sources; the item stays `pending` until the worker phase has encoded its pictures (with heartbeats). Picture
  bytes per bundle ≤ 18 MiB (inside the 20 MiB ZIP limit); more pictures go through Content → Media. Test: a 60-picture
  ZIP returns 201 in < 2 s; the child sees no secret env variable.
- **F3-A9 (VS15, VF30) Rate limits.** The signed URL's HMAC covers `learn-media|<sha>|<e>|<u>` with `u` the learner or
  session id; signed requests are limited per `u` (600/min), unsigned cache misses per IP (3,000/min), 304s not counted.
  This replaces "300 a minute per client address" (a college lab sits behind one IP).
- **F3-A10 (VS17, VS30) Alt rules.** M7 adds: alt and caption contain no `[[`, `](`, URLs or backticks, a caption has no
  links, and alt is escaped when spliced into Markdown (`withMarkerAlt`). An option picture's alt containing correct,
  right, answer, sahi, galat or wrong (any language) is a warning the reviewer must clear.
- **F3-A11 (VS24) Function grants.** Both functions set `search_path`; `REVOKE EXECUTE … FROM PUBLIC` and, in a DO block,
  from `anon`, `authenticated` and `service_role` when they exist; the migrate test asserts none of the three has
  EXECUTE. (No `parikshaa_owner` role exists, so ownership stays with the migrating role.)
- **F3-A12 (VS26)** `emptyTrash` deletes an object only after re-checking inside a transaction that no `content_media`
  row has that `object_key`.
- **F3-A13 (VS28)** `GET /api/media/:sha256` (`bank-routes.ts`) gains `content-security-policy: default-src 'none';
  sandbox`, `cross-origin-resource-policy: same-origin`, `content-disposition: inline` and a per-IP limit. Re-encoding
  exam uploads is out of scope (exam product).
- **F3-A14 (VS32)** `main.ts` refuses to boot with `NODE_ENV=production` and no `learn-media` storage; inline bytes are
  allowed only in dev and CI.
- **F3-A15 (VF31) Phone size.** The encoder writes a 1600 px and an 800 px rendition (`<sha>-800.webp`); `Figure` serves
  `srcset` 800w/1600w with `sizes`; output > 200 KB warns and > 600 KB is refused (replacing the 1 MiB cap).
- **F3-A16 (D3, D13)** Admin routes use `content:read`, `content:edit` and `content:publish` (show again), under
  `/practice-admin/content/media`, tag "Content (staff)"; the console screen is Content → Media (no Practice → Pictures
  tab).
- **F3-A17 (VF27)** The content hash folds picture source hashes only when the item has `media` or `images[].file`, so
  re-uploading unchanged picture-less items gives the same hash (golden-hash test over all samples).
- **F3-A18** The migration is `0082_content_media.sql`; it depends on `0077` (`parent_lesson_id`) and `0080`
  (`content_versions`), and carries F4's library columns (PLAN D1).

---

## 1. Goal

A learner sees every picture a question or lesson needs: the grid in a DSA statement, the chart a data-interpretation
MCQ asks about, the figure series in a reasoning question where the **options themselves are pictures**, the diagram in
a DBMS lesson, the worked figure in an explanation. The picture comes with the content, through the same bulk upload,
is checked by machine, is stored in the database's world (not in the repo), has alt text in both languages, loads fast
on a phone on 4G, never leaks a locked editorial or a premium lesson, and can be listed, hidden and removed from the
console.

**Done when:**

1. A ZIP bundle with pictures (MCQ stem images, `[[img:key]]` in a statement, an editorial, MCQ options, a lesson
   section) passes the gates, publishes, and Learn shows the pictures with English or Hinglish alt and caption.
2. The `MCQ_IMAGES_PASS = false` rule (`packages/api/src/content-rules.ts` line 41) is gone: pictures are taken, not
   refused. This also answers the owner's open question (2) of 18 Nov (`docs/LEARN-HANDOFF.md` line 851).
3. A bad picture (SVG, script-carrying polyglot, animated GIF, a 20000 × 20000 "bomb", a 9 MB photo, missing Hinglish
   alt) fails its item with a plain message naming the file.
4. Locked text stays locked: no URL that opens a premium lesson's or an unopened editorial's picture is ever sent to a
   learner who cannot read that text.
5. Console → Practice → **Pictures**: every picture, where it is used, upload, hide (with a reason), delete when unused.
6. Unused pictures disappear from the bucket on their own after 30 days.

**Not in F3:** the dry-run player and its frames (F2), the bilingual text model and the language switch (F1), the
per-item editors of the admin panel (F6; F3 gives them a `MediaPicker`), video (Phase 4, DRM), and OG/social images
(LV-R3).

---

## 2. Current state (what exists, with file paths)

| Area | What there is | Where |
|---|---|---|
| Exam pictures | `question_media` table: bytes **in Postgres** (`bytea`), one row per `(org_id, sha256)`, staff-only RLS; served to anyone by hash through `question_media_by_hash()` (SECURITY DEFINER) | `packages/store/migrations/0012_question_media.sql` |
| Picture checks | `imageMimeOf()` sniffs PNG, JPEG, GIF, WebP by leading bytes (never by the name or the client's type); `MAX_IMAGE_BYTES = 2_000_000`; SVG refused "since it can carry script"; `NotAnImage` | `packages/store/src/question-media.ts`, test `question-media.test.ts` |
| Exam picture routes | `POST /media` (`exam:write`, base64 JSON, `bodyLimit` 3 MB) → `{media, url}`; `GET /media/:sha256` with no session ("an `<img>` cannot send one"), `cache-control: public, max-age=31536000, immutable`, `x-content-type-options: nosniff`, `content-security-policy: default-src 'none'` | `packages/api/src/bank-routes.ts` lines 217–266; `S.mediaUploadBody`, `S.mediaParams` in `packages/api/src/schemas.ts` |
| Domain | `QuestionImage {media, alt}` on a question's stem and passage; `validateQuestion()` checks the hash format, alt not blank, `MAX_IMAGES` | `packages/core/src/domain.ts` lines 64–96, `packages/core/src/validate.ts` lines 29–91, `candidate-view.ts` line 113 |
| Exam UI | `Figures` renders `question.images` as `<img src="/api/media/<sha>">` with `loading="lazy"` | `packages/web/src/components/Paper.tsx` lines 6–17 |
| Console picture field | `PictureFields` + `DropZone` (PNG/JPEG/GIF/WebP, 2 MB), alt input per picture | `packages/console/src/components/QuestionFields.tsx` line 426; `ConsoleClient` `POST /media` in `packages/console/src/api.ts` line 1357 |
| Object storage | `BlobStore {put, get, remove}` and `MemoryBlobs`; `SupabaseStorage` over the Storage REST API with the project secret key, refuses a **public** bucket (`ensureBucket()`); `storageFromEnv()` reads `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `MEDIA_BUCKET` (default `proctor-media`) | `packages/store/src/blobs.ts`, `packages/api/src/storage.ts`, `storage.test.ts`; wired in `packages/api/src/main.ts` lines 110–118 and `assemble.ts` (proctor, candidates, hire stores) |
| Trash and sweep | `media_trash (org_id, object_key)` + hourly `sweepMedia()` (proctor photos only), `RETENTION_WORKER` | `0066_media_storage.sql`, `assemble.ts` lines 422–426, `main.ts` lines 206–219; `media-move-cli.ts` (Postgres → bucket) |
| Bundle reading | ZIP read as a stream with limits (20 MiB file, 60 MiB inflated, 2,000 entries, 600 items), `..`/absolute paths refuse the file, hidden files and `__MACOSX` skipped. **Every file is inflated into memory, but only `*.json` and `$file` text are used: picture files are dropped.** `$file` must be UTF-8 | `packages/api/src/content-bundle.ts` (`unzip`, `zipBundle`, `hidden`, `resolveFiles`) |
| Content hash | SHA-256 of the canonical JSON; a picture's bytes are not in it (so a new picture with the same JSON would be "skipped") | `content-bundle.ts` `contentHash` |
| Format | MCQ `images: [{file, alt ≥ 15}]`, at most 4, `x-needs-platform: "Image files inside a ZIP bundle, uploaded by the importer."`; `visual` (data, `[[visual:id]]`) for DSA and lessons; no picture field anywhere else | `docs/content/schema/mcq.schema.json`, `common.schema.json` `$defs/visual`; `docs/content/CONTENT-FORMAT.md` §2d, §6, §12 (row "MCQ images in a ZIP") |
| Gate | `MCQ_IMAGES_PASS = false`: an MCQ with `images` **fails** ("pictures in an upload are not taken yet") | `packages/api/src/content-rules.ts` lines 36–41, 160–162; test `content-bundle.test.ts` line 150 |
| Projection | `mcq()` ignores `images`; `editorialText()` replaces `[[visual:id]]` by alt text; `lessonBody()` renders sections to Markdown | `packages/api/src/content-publish.ts` |
| Drafts and publish | `content_items` (draft/published, `built jsonb`, `problem_id`/`lesson_id`), `content_upload_items` (pending/checking/…); worker `claimNext` → `runGates` → `finishItem`; `SiteWriter.write` then `markPublished` | `0075_content_uploads.sql`, `packages/store/src/content-store.ts`, `packages/api/src/content-uploads.ts` |
| Learn rendering | `@parikshaa/brand/markdown` builds React elements, never HTML; `![alt](src)` is not recognised (stays text); no figures. Options are plain text (`choice.tsx` lines 83–104). `LearnWorkspace`, `LearnLesson`, `LearnAptitude`, `LearnSql` show no pictures | `packages/brand/src/markdown.tsx`, `packages/web/src/learn/*.tsx`, test `packages/web/src/components/Markdown.test.tsx` |
| Learner session | Bearer token (`practice-routes.ts` `bearer`), so a plain `<img>` request carries no session | `packages/api/src/practice-routes.ts` lines 252–268 |
| Locks | Lesson body `""` and quiz `[]` when Plus-locked (`prep.ts` lines 150–163, 261–273); problems have no per-item Plus lock yet (CONTENT-FORMAT §12); editorial `null` until solved or tried enough, and during a contest (`problemView`, `practice-routes.ts` lines 66–78) | |
| Edge and headers | Vercel proxies `/api/*` to the VPS with `x-vercel-enable-rewrite-caching: 0` ("never kept by the CDN"); `/assets/*` immutable; pages CSP `img-src 'self' data: blob:` | `packages/api/src/vercel-output.ts` lines 48, 74; `packages/api/src/page-headers.ts` line 39 |
| Topology | Browser → Vercel (static + `/api` proxy) → Hostinger KVM 2 VPS (2 vCPU, Caddy, API, runner) → Supabase Mumbai (Postgres + Storage) | `docs/STAGING.md` §0, §1.3; `docs/learn/ARCHITECTURE.md` §1, §8 |
| Signing keys | Purpose-keys derived from the server secret: `createHmac("sha256", secret).update("parikshaa-candidate-reports")` | `packages/api/src/candidate-report.ts` line 29, `ai-interview.ts` line 133 |
| Dependencies | No image library: `sharp` is not in `package-lock.json`. Runtime image `node:26-alpine` | `Dockerfile` |

What is missing, in one line: pictures cannot travel in a bundle, have no store outside Postgres for content, no
access rule beyond "know the hash", no alt in two languages, no renderer in Learn, no console screen, and no cleanup.

---

## 3. Design

### 3.1 Decisions

| Question | Decision | Why (and what was weighed) |
|---|---|---|
| How pictures arrive | (a) **In the ZIP bundle**, next to the item (main path); (b) console **Practice → Pictures**, one or many files; (c) by **hash** of a picture already in the library (`"media": "<sha256>"`), so a later version of an item need not ship the file again | The team's content comes by bulk upload (row 141). A single-file JSON bundle cannot carry bytes (same rule as `$file`); base64 `data:` in JSON was rejected (bloats the 20 MiB file, hides pictures from review) |
| Reference syntax | **`[[img:<key>]]`** with a `media[]` list on the item | Same family as `[[visual:id]]` and `[[code-tabs]]`; alt stays a structured field (checked per language, length-capped, translated through F1's mirror) instead of living inside Markdown. `![alt](media:id)` was rejected: it invites `![](https://…)` (tracking pixels, hotlinking, licence problems), the renderer has no image syntax, and alt in Markdown cannot be gated per language |
| Types in | PNG, JPEG, WebP; GIF only if it has one frame | What authors and drawing tools export. **SVG refused** (script, external refs, `foreignObject`; diagrams drawn from data belong to F2's renderer, which makes its own safe SVG). **Animated** GIF/PNG/WebP refused (WCAG 2.2.2 pause/stop, `prefers-reduced-motion` cannot be honoured, size; step-through belongs to F2). HEIC, AVIF, BMP, TIFF refused with "export as PNG or JPEG" |
| Re-encode | **Always**, with `sharp` (libvips, Apache-2.0) → WebP: lossless from PNG/GIF (diagrams, text stays crisp), quality 82 from JPEG; long side ≤ 1600 px (never upscaled); EXIF/XMP/ICC/comments dropped; orientation applied; transparency flattened onto white | Kills polyglots (a file that is also HTML or ZIP), malformed chunks aimed at decoders, phone GPS in EXIF; one format and size class for every client. The alternative of stripping chunks without decoding was rejected: it trusts the pixel data |
| Storage | **Supabase Storage, new private bucket `learn-media`**, via `BlobStore`; metadata in Postgres; bytes in Postgres only when no bucket is configured (dev, CI) | See §3.11 |
| Serving | Same origin, `/api/learn-media/<sha256>.webp`, immutable. **Open** (no session, CDN) for a public item's statement or lesson picture; **signed** (HMAC, 6–12 h) for editorial, premium and draft pictures | A Bearer session cannot ride on `<img>`; signed URLs keep plain `<img>`, work in the console and the Android app, and keep locks honest. Fetch-as-blob was rejected (more client code, no browser cache across reloads, object-URL leaks) |
| Alt text | Required, 15–300 characters, **in every required language** (F1 `REQUIRED_TEXT_LANGUAGES` / `manifest.languages`); optional caption ≤ 300 | Screen readers, slow networks (alt shows while loading or on failure), Sahayak reads alt (it never gets pixels) |
| Cleanup | Uses tracked per item version; a picture with no use for **30 days** goes to trash and the hourly sweep deletes it from the bucket | Room to roll back and to re-upload without re-encoding; no orphan bytes paid for forever |

### 3.2 Format (CONTENT-FORMAT v1.1, additive: no schema id change)

New `$defs/media` in `docs/content/schema/common.schema.json`:

```json
"media": {
  "type": "object",
  "additionalProperties": false,
  "required": ["key", "alt"],
  "oneOf": [{ "required": ["file"] }, { "required": ["media"] }],
  "properties": {
    "key": { "type": "string", "pattern": "^[a-z0-9-]{1,40}$", "description": "Named by [[img:<key>]] in this item's Markdown." },
    "file": { "type": "string", "pattern": "^(?![/\\\\])(?!.*\\.\\.)[^:\\\\]{1,200}\\.(png|jpe?g|webp|gif)$", "description": "A picture in the bundle, relative to this item's JSON file (like $file)." },
    "media": { "type": "string", "pattern": "^[0-9a-f]{64}$", "description": "A picture already in the site's library: console, Practice, Pictures, Copy reference." },
    "alt": { "type": "string", "minLength": 15, "maxLength": 300, "description": "What the picture shows that matters for the question, for a screen reader and for a slow network." },
    "caption": { "type": "string", "minLength": 2, "maxLength": 300, "description": "Shown under the picture. Markdown inline only." },
    "brief": { "type": "string", "maxLength": 1000, "description": "For the illustrator: what to draw. Never shown to learners." }
  },
  "x-db": "content_media (bytes) and content_media_uses (where it is shown)"
}
```

- **`media`** (optional, `maxItems: 20`, keys unique) on `dsa-problem`, `sql-problem`, `mcq` and `lesson`.
  `project` and `system-design` get it when Learn has their pages (F2/F6 Kadam 3/4).
- **MCQ `images[]`** stays (the figures under the stem, stored as `question.images` so the exam app and the console
  preview keep working) and gains the same `file` **or** `media` choice: `{"file" | "media", "alt"}`, at most 4.
- **Markers.** `[[img:<key>]]` may appear in any Markdown text of the item: DSA `statement`, `input_format`,
  `output_format`, `constraints`, `hints[]`, `editorial`, sample `explanation`; SQL `stem`, `editorial`; MCQ `stem`,
  `passage.text`, each of `options[]`, `explanation`, `shortcut`; lesson `sections[].body`, `sections[].qa[].a`,
  `quiz[].stem`, `quiz[].options[]`, `quiz[].explanation`, `hands_on[].task`. A marker alone in its paragraph is a
  **figure** (block); a marker inside text (an option, a table cell) is an **inline picture**. A marker inside a code
  span or fence is literal text. An option that is only `[[img:fig-b]]` is a picture option; its accessible name is
  that picture's alt.
- **Translations (F1 contract).** `translations.<lang>.media[]` mirrors `media[]` matched by `key`, text keys only:
  `alt`, `caption`. `translations.<lang>.images[]` matches by `file` (or `media`), key `alt`. A per-language picture
  (`file` inside a translation) is **not accepted** until the owner answers F1 §9 Q7 (recommended: no words inside
  pictures; words go in the caption, which is translated). Add to F1's `$defs/text` table: `media[]{key→match, alt,
  caption}` for `dsa-problem`, `sql-problem`, `mcq`, `lesson`.
- **Bundle layout.** Pictures anywhere under the bundle root; `file` resolves relative to the item's JSON file exactly
  like `$file` (`posix.normalize(join(dir, file))`, inside the root, not hidden). Convention:

  ```
  apt-logical-figure-series/            (the bundle's folder; manifest.json at its root)
    manifest.json
    aptitude/apt-logical-next-figure.json
    aptitude/media/next-figure-stem.png
    aptitude/media/next-figure-a.png ... next-figure-d.png
    lessons/dbms-normal-forms.json
    lessons/media/2nf-split.png
  ```

- **Example** (MCQ whose options are pictures, base English, with F1's Hinglish mirror):

  ```json
  {
    "schema": "parikshaa.content/mcq@1",
    "slug": "apt-logical-next-figure",
    "version": 1,
    "text_language": "en",
    "kind": "mcq",
    "stem": "Which figure comes next in the series?\n\n[[img:series]]",
    "options": ["[[img:opt-a]]", "[[img:opt-b]]", "[[img:opt-c]]", "[[img:opt-d]]"],
    "correct": 2,
    "media": [
      { "key": "series", "file": "media/next-figure-stem.png", "alt": "Four squares in a row. 1: dot top left. 2: dot top right. 3: dot bottom right. 4: dashed, with a question mark." },
      { "key": "opt-a", "file": "media/next-figure-a.png", "alt": "Option A: a square with the dot in the top left corner." },
      { "key": "opt-b", "file": "media/next-figure-b.png", "alt": "Option B: a square with the dot in the top right corner." },
      { "key": "opt-c", "file": "media/next-figure-c.png", "alt": "Option C: a square with the dot in the bottom left corner." },
      { "key": "opt-d", "file": "media/next-figure-d.png", "alt": "Option D: a square with the dot in the centre." }
    ],
    "translations": {
      "hi-Latn": {
        "stem": "Series me agla figure kaunsa aayega?\n\n[[img:series]]",
        "options": ["[[img:opt-a]]", "[[img:opt-b]]", "[[img:opt-c]]", "[[img:opt-d]]"],
        "media": [
          { "key": "series", "alt": "Ek line me chaar square. 1: dot upar baayein. 2: dot upar daayein. 3: dot neeche daayein. 4: dashed, sawaal ke nishaan ke saath." },
          { "key": "opt-a", "alt": "Option A: square jisme dot upar baayein kone me hai." }
        ]
      }
    }
  }
  ```

  (The translation above is cut short; the gate needs every key.)
- **Content hash** (CONTENT-FORMAT §2a, changed): before hashing, the importer adds to each `media[]` and `images[]`
  entry the SHA-256 of the **file as uploaded** (`source_sha256`). A new picture under the same JSON changes the hash,
  so the version rule applies (draft replaced, or "raise the version" once published). The source hash, not the
  re-encoded one, is used, so upgrading `sharp` never makes unchanged content look changed.
- **Authoring.** `brief` lets the writing AI describe a picture it cannot draw; the validator's
  `--allow-missing-media` (drafting only) accepts a `brief` without a file; the upload never does.
  `docs/content/INSTRUCTIONS.md`, `docs/content/prompts/_shared-rules.md` and the MCQ, lesson and DSA prompts get the
  rules: own drawings or exports only (no screenshots of other sites, books or apps; no real company logos, DESIGN-SYSTEM
  §9), no words inside pictures, alt describes what the question needs and never explains the answer or the rule
  the question asks for (say what each square shows, not how it changes), light background, a picture only when words
  cannot do the job (dry runs are F2 visuals, not pictures).

### 3.3 Upload gates (gate name `media` in the report)

Pictures need their bytes, so their checks run **at intake**, in `ContentUploads.upload()`
(`packages/api/src/content-uploads.ts`), after gate 1 (schema) and before gate 2 (rules), while the request waits.
Each problem fails only the item that uses the picture, and names the file.

| # | Check | Level | Message (shape) |
|---|---|---|---|
| M1 | `file` is in the bundle, inside the root, not hidden | error | `media[opt-b]: media/next-figure-b.png not found` / `is outside the bundle` |
| M2 | Bytes are PNG, JPEG, WebP or GIF by signature (`imageMimeOf`); SVG/HTML/XML/PDF named as such | error | `… is an SVG: export it as PNG (diagrams drawn from data go in visuals)` |
| M3 | File ≤ 5 MiB; distinct pictures per bundle ≤ 300; per item ≤ 20 `media` + 4 `images` | error | `… is 7.2 MB; a picture can be at most 5 MB` |
| M4 | Dimensions read from the header **before decoding**: each side 16–8000 px, ≤ 24 megapixels, aspect between 1:6 and 6:1 | error | `… is 20000 × 20000 px; at most 8000 px a side` / `too long and thin: split it` |
| M5 | Not animated: GIF with more than one image, PNG with `acTL`, WebP with `ANIM` | error | `… is animated: use a dry-run visual (step by step) or one still picture` |
| M6 | Re-encode succeeds within 10 s; output ≤ 1 MiB | error | `… is too detailed for 1 MB at 1600 px: crop it or use fewer colours` |
| M7 | Alt in the base and in every required language (F1), 15–300 chars; not the file name; not equal across languages | error; equal text is a warning | `translations.hi-Latn.media[opt-b].alt missing` |
| M8 | Every `[[img:key]]` names a `media` key of this item; no `![…](…)` image syntax anywhere | error | `options[1]: [[img:opt-x]] has no picture with that key` |
| M9 | Every `media` entry is used by at least one marker | warning | `media[old-chart] is not used: it will not be shown` |
| M10 | `media: <sha>` exists in this site's library | error | `media[stem]: no picture with that hash in the library; include the file` |
| M11 | The same picture under two keys of one item | warning | `media[a] and media[b] are the same picture` |
| M12 | A public lesson placed after the track's free modules (its pictures would be open while its text is locked) | **error** (F3-A1) | `placement: a public lesson after the free modules; mark it premium or move it` |
| M2b | (F3-A7) The source SHA-256 is on the org's `content_media_blocklist` | error | `media[opt-b]: this picture was taken down` |

`MCQ_IMAGES_PASS` and its rule (`content-rules.ts` lines 36–41, 160–162) are deleted; `content-bundle.test.ts` line
150 is turned into "an MCQ with pictures passes". Console `GATE_WORDS` (`BulkUpload.tsx` line 25) gains
`media: "Pictures"`.

**The intake pipeline** (all under the existing upload request, `exam:write`):

1. `readBundle()` returns, besides `items`, `assets: ReadonlyMap<string, Uint8Array>`: the ZIP's non-JSON, non-hidden
   files (already inflated today and thrown away). JSON bundles return an empty map.
2. For each item that passed gate 1: `collectMedia(type, item)` (new, `packages/api/src/content-media-refs.ts`) lists
   every `media[]`/`images[]` entry with its resolved path and every marker with the field it sits in.
3. Distinct files (by source SHA-256) go through `inspectImage()` (M2–M5, header only) then `normaliseImage()` (M6),
   **one at a time** (`sharp.concurrency(1)`, a queue per process): first look up `content_media` by
   `(org_id, source_sha256, pipeline)`; a hit skips the encode.
4. New pictures: `put(<org>/<sha256>.webp)` to the bucket, then insert the `content_media` row (an object without a
   row is an orphan the reconcile job removes; a row never points to a missing object).
5. The item's resolved pictures go in a new `content_upload_items.media jsonb` column (`{"<key>": {sha256,
   source_sha256, width, height}}`, plus `images`), carried by `claimNext` to the worker and by `finishItem` into
   `content_items.built.media` and `content_items.media` (the sha list). The item JSON itself is not rewritten, so it
   stays valid against its schema.
6. The content hash is computed with the source hashes folded in (§3.2).

The local validator (`scripts/content-validate.mjs`) does M1–M5 and M7–M11 with a small header parser (PNG `IHDR`
and `acTL`, JPEG `SOFn`, WebP `VP8 `/`VP8L`/`VP8X`+`ANIM`, GIF image count), no `sharp`; for M6 it warns when a raw file
is over 1.5 MiB. A parity test in `content-kit.test.ts` runs both on the same fixtures.

### 3.4 Data model: migration `0078_content_media.sql`

```sql
-- Pictures in Learn content (F3): statements, MCQ stems and options,
-- explanations, editorials, lessons. The bytes are re-encoded at upload and
-- kept in the private bucket learn-media (Postgres only without one); this
-- table is the library. Staff only, like 0075: a learner has no policy, and
-- reads a picture only through the API or the two functions below.
CREATE TABLE content_media (
  org_id          text        NOT NULL REFERENCES organisations (id),
  sha256          char(64)    NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),        -- of the bytes served
  source_sha256   char(64)    NOT NULL CHECK (source_sha256 ~ '^[0-9a-f]{64}$'), -- of the file uploaded
  pipeline        smallint    NOT NULL CHECK (pipeline >= 1),                     -- encoder settings version
  mime            text        NOT NULL CHECK (mime IN ('image/webp', 'image/png', 'image/jpeg')),
  width           integer     NOT NULL CHECK (width BETWEEN 1 AND 1600),
  height          integer     NOT NULL CHECK (height BETWEEN 1 AND 1600),
  bytes           integer     NOT NULL CHECK (bytes BETWEEN 1 AND 1048576),
  object_key      text        CHECK (object_key IS NULL OR object_key ~ '^[A-Za-z0-9_-]{1,80}/[0-9a-f]{64}\.(webp|png|jpg)$'),
  inline_bytes    bytea,
  name            text        NOT NULL CHECK (length(name) BETWEEN 1 AND 200),   -- first file name, for the library
  first_upload_id text,                                                           -- null: added in the console
  created_by_id   text        NOT NULL,
  created_by_name text        NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  -- When the last use went away (NULL while something uses it). Swept 30 days later.
  released_at     timestamptz DEFAULT now(),
  PRIMARY KEY (org_id, sha256),
  UNIQUE (org_id, source_sha256, pipeline),
  CHECK ((object_key IS NULL) <> (inline_bytes IS NULL))
);
CREATE INDEX content_media_released_idx ON content_media (org_id, released_at) WHERE released_at IS NOT NULL;

-- Where a published problem or lesson shows a picture (written at Publish,
-- like F2's content_visuals). locked_with says which lock opens it.
CREATE TABLE content_media_uses (
  org_id         text        NOT NULL REFERENCES organisations (id),
  id             text        NOT NULL,
  problem_id     text,
  lesson_id      text,
  ref_key        text        NOT NULL CHECK (ref_key ~ '^[a-z0-9-]{1,40}$'),     -- the item's key; MCQ images: stem-1..4
  sha256         char(64)    NOT NULL,
  locked_with    text        NOT NULL CHECK (locked_with IN ('statement', 'editorial', 'lesson')),
  tier           text        NOT NULL CHECK (tier IN ('public', 'premium')),
  alt            jsonb       NOT NULL CHECK (jsonb_typeof(alt) = 'object' AND (alt ? 'en' OR alt ? 'hi-Latn')),
  caption        jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(caption) = 'object'),
  item_slug      text        NOT NULL,
  item_version   integer     NOT NULL CHECK (item_version >= 1),
  hidden_at      timestamptz,                                                     -- staff hid it: learners get the alt text
  hidden_by_id   text,
  hidden_by_name text,
  hidden_reason  text        CHECK (hidden_reason IS NULL OR length(hidden_reason) <= 300),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, problem_id, ref_key),
  UNIQUE (org_id, lesson_id, ref_key),
  CHECK ((problem_id IS NULL) <> (lesson_id IS NULL)),
  FOREIGN KEY (org_id, sha256)     REFERENCES content_media (org_id, sha256),     -- RESTRICT: a shown picture cannot be deleted
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, lesson_id)  REFERENCES prep_lessons (org_id, id) ON DELETE CASCADE
);
CREATE INDEX content_media_uses_sha_idx ON content_media_uses (sha256) WHERE tier = 'public' AND hidden_at IS NULL;

-- The current version's pictures (draft or published), so cleanup never takes a draft's.
ALTER TABLE content_items ADD COLUMN media char(64)[] NOT NULL DEFAULT '{}';
CREATE INDEX content_items_media_idx ON content_items USING gin (media);
-- Pictures resolved at intake, carried to the worker with the item.
ALTER TABLE content_upload_items ADD COLUMN media jsonb NOT NULL DEFAULT '{}';

-- Objects to delete from the learn-media bucket (the proctor trash, 0066, is
-- for the other bucket and its sealed photos: kept apart on purpose).
CREATE TABLE content_media_trash (
  org_id     text        NOT NULL,
  object_key text        NOT NULL,
  trashed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, object_key)
);

-- RLS: tenant_isolation (RESTRICTIVE) + <table>_staff on all three, the 0075 DO-block pattern.
GRANT SELECT, INSERT, UPDATE, DELETE ON content_media, content_media_uses TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON content_media_trash TO parikshaa_app;

-- AMENDED (F3-A1, A2, A7, A11): open = statement uses of published, public problems that are not lesson
-- children (p.parent_lesson_id IS NULL), never lessons, and m.blocked_at IS NULL; content_media_signed also skips
-- blocked pictures; REVOKE EXECUTE from PUBLIC, anon, authenticated, service_role. See PLAN P11.
-- Open pictures: in a published, public item's statement or lesson, not hidden.
-- Anyone may fetch these by hash (they would see them on the page anyway).
CREATE FUNCTION content_media_open(wanted char(64)) RETURNS TABLE (mime text, object_key text, inline_bytes bytea)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT m.mime, m.object_key, m.inline_bytes FROM content_media m
  WHERE m.sha256 = wanted AND EXISTS (
    SELECT 1 FROM content_media_uses u
    LEFT JOIN practice_problems p ON (p.org_id, p.id) = (u.org_id, u.problem_id)
    LEFT JOIN prep_lessons l ON (l.org_id, l.id) = (u.org_id, u.lesson_id)
    WHERE u.org_id = m.org_id AND u.sha256 = m.sha256 AND u.tier = 'public' AND u.hidden_at IS NULL
      AND u.locked_with IN ('statement', 'lesson') AND coalesce(p.published, l.published))
  LIMIT 1 $$;
-- Any picture by hash: called by the API only after it has checked a signature.
CREATE FUNCTION content_media_signed(wanted char(64)) RETURNS TABLE (mime text, object_key text, inline_bytes bytea)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT mime, object_key, inline_bytes FROM content_media WHERE sha256 = wanted LIMIT 1 $$;
REVOKE ALL ON FUNCTION content_media_open(char), content_media_signed(char) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION content_media_open(char), content_media_signed(char) TO parikshaa_app;
```

(`practice_problems.published` and `prep_lessons.published` exist today: LEARN-HANDOFF §5 "Row 141" design note 2.
The upload gate, not the CHECK, enforces that every required language has alt; the CHECK only refuses an empty map.)

**Store** `packages/store/src/content-media.ts`, `ContentMediaStore` (exported from `@parikshaa/store`; staff scope
like `content-store.ts`):

- `bySource(orgId, sourceSha, pipeline)`, `add(orgId, row, blobs)` (put then insert; upsert-nothing on conflict).
- `replaceUses(orgId, owner, uses[], at)`: one transaction; upsert by `ref_key`, delete keys the new version does not
  have; sets `released_at = NULL` for shas now used and `released_at = now()` for shas with no use left anywhere
  (no `content_media_uses` row and no `content_items.media` containing it).
- `setItemMedia(orgId, namespace, slug, shas, at)`: called by `finishItem` (draft) with the same release bookkeeping.
- `usesFor(orgId, owner)` (learner views, through the service), `library(orgId, {filter, cursor, limit})` (keyset by
  `created_at, sha256`; use counts), `detail(orgId, sha)` (uses + drafts), `setHidden(orgId, useId, hidden, by,
  reason)`, `remove(orgId, sha)` (refused while used: 409; moves the object key to trash), `open(sha)`, `signed(sha)`,
  `sweep(orgId, now, graceDays = 30)` (rechecks use inside the transaction before trashing), `emptyTrash(orgId, blobs)`,
  `moveToBlobs(orgId, blobs)` (inline → bucket, for `media-move`).

### 3.5 Publish and the learner API

**Projection** (`packages/api/src/content-publish.ts`): `ProblemProjection` and `LessonProjection` gain
`media: MediaUse[]` (`{key, sha256, lockedWith, alt: {en?, "hi-Latn"?}, caption, width, height}`), built from
`built.media` and the translations. `lockedWith` comes from where the key's markers are, the most open place winning:
DSA statement, formats, constraints, hints and sample explanations, SQL stem, MCQ stem, passage, options and `images`,
lesson quiz stems and options, hands-on task → `statement`; editorial, MCQ explanation and shortcut, quiz explanation →
`editorial`; lesson sections → `lesson`. `tier` is the item's (a lesson's quiz and hands-on problems take the
lesson's). MCQ `images[]` also fill `question.images` (`{media: sha256, alt: base}`), so `validateQuestion` and the
exam-style `Figures` keep working. Markers stay in the stored Markdown.

**Publish** (`SiteWriter.write`, `content-uploads.ts`): after the problem or lesson row (and a lesson's quiz and
hands-on problems) is written, `media.replaceUses()` for each, then `markPublished`. If it fails, the publish of that
item is refused with the error (the row exists but shows alt text only, never a broken picture).

**Learner views** (`packages/api/src/practice.ts` `problem()`, `packages/api/src/prep.ts` lesson view, and the lesson
quiz): a new field

```ts
media: { key: string; url: string; alt: string; caption: string | null; width: number; height: number }[]
```

with alt and caption in the served language (F1's `textLang`, falling back to the base), only for uses whose lock is
open, never hidden ones:

| Use | Who gets it | URL |
|---|---|---|
| `statement`, public item | anyone who gets the problem | open `/api/learn-media/<sha>.webp` |
| `statement`, premium item | anyone who gets the problem today (no per-item lock yet); only the entitled once the lock exists | signed |
| `editorial` | only when `editorial` is non-null in the same response (solved, enough tries, no contest) | signed |
| `lesson`, public tier | when the lesson is not locked | open |
| `lesson`, premium tier | when the lesson is not locked for this learner | signed |
| any, draft | staff only (console) | signed, 1 h |
| hidden by staff | nobody; the marker renders as the alt text | none |

So a URL that opens a locked picture exists only after the lock that guards its text has said yes.

> **Amended (F3-A1, F3-A2):** every `lesson` use (public or premium, including a lesson's quiz and hands-on problems)
> is **signed** and listed only when the lesson is not locked for this learner; premium problem statements are refused
> at publish until the problem lock exists (PLAN D30). Zod response
schemas in `practice-routes.ts` and `prep-routes.ts` (`problemView`, lesson view) gain `media`; `npm run openapi`.
Client types in `packages/web/src/practice/client.ts`.

**Text without the renderer.** `withMediaAlt(md, media, lang)` in `packages/core/src/visual.ts` (beside F2's
`withVisualAlt`, same regex style) turns each `[[img:key]]` into `*<alt>*`: used for Sahayak's tutor context
(`packages/api/src/sahayak.ts`), the library and lesson-quiz explanations (`library-content.ts`, `prep.ts`), and any
client that does not pass `media` to the Markdown renderer. No client ever shows a raw marker.

### 3.6 Serving: `GET /api/learn-media/:name`

> **Amended (F3-A4, A5, A6, A9, A13, A14):** cache headers, the separate signed path `/api/learn-media/s/…`, purge by
> tag, bytes-only LRU, hash verification after every bucket read, per-learner rate limits and the production boot rule
> replace the corresponding bullets below. PLAN P23 has the final list.

New file `packages/api/src/content-media-routes.ts` (registered in `server.ts` beside the bank routes).

- `:name` is `<sha256>.<ext>` (`^[0-9a-f]{64}\.(webp|png|jpg)$`, else 404). Optional query `e` (expiry, Unix seconds)
  and `s` (signature).
- **Without `s`:** `content_media_open(sha)`. Found → 200 with
  `content-type` from the row (never from the request), `cache-control: public, max-age=31536000, immutable`,
  `cdn-cache-control` the same, `etag: "<sha>"` (304 on `If-None-Match`), `x-content-type-options: nosniff`,
  `content-security-policy: default-src 'none'; sandbox`, `cross-origin-resource-policy: same-origin` (no hotlinking
  from other sites), `content-disposition: inline; filename="<sha>.webp"`.
- **With `s`:** verify `s == base64url(HMAC(key, "learn-media|<sha>|<e>"))[0..22]` with `timingSafeEqual`, `e` in the
  future and at most 12 h ahead; then `content_media_signed(sha)`. 200 with the same headers except
  `cache-control: private, max-age=<e − now>, immutable` (the CDN does not keep it).
- **Anything else** (unknown, not open, bad or expired signature): **404** with `cache-control: no-store`. One answer
  for all, so the route is no oracle for "exists but locked", and a CDN never keeps a 404 that turns into 200 at
  publish.
- **Key:** `createHmac("sha256", secret).update("parikshaa-learn-media").digest()` from the server secret `assemble()`
  already receives (`o.secret`, the `candidate-report.ts` pattern): no new key for the owner. Rotating that secret ends
  every signed URL; clients refetch the item and get new ones.
- **Expiry:** `e = (floor(now / 6 h) + 2) × 6 h`: the same URL for six hours (browser cache hits within a session),
  valid 6–12 h. A Learn tab open longer sees an image error and refetches the item (§3.8).
- **Bytes:** from the bucket (`learn-media`, `BlobStore.get`) or `inline_bytes`; an in-process LRU of 64 MB by sha
  (immutable, so always safe) in front. A missing object logs an error and answers 404.
- **Rate limit:** the existing `RateLimiter` (`packages/api/src/rate-limit.ts`), per client address, 300 a minute on
  this route (the CDN takes the open ones).
- **CDN** (`packages/api/src/vercel-output.ts`): one route before the generic `/api` one:
  `{ src: "^/api/learn-media/([0-9a-f]{64}\\.(?:webp|png|jpg))$", dest: "<origin>/api/learn-media/$1", transforms: edge,
  headers: { "x-vercel-enable-rewrite-caching": "1" } }` (query string passes through; `private` and `no-store`
  answers are not kept). The generic `/api` route keeps `"0"`. To verify on staging: Vercel keeps the open answer
  (second fetch `x-vercel-cache: HIT`), never a signed one, and a cache tag per picture can be purged for a takedown
  (§7).
- **Exam fallback:** `GET /api/media/:sha256` (`bank-routes.ts`) tries `question_media` first and then
  `content_media_open`, so a content MCQ's `question.images` also show in exam-style components. A content MCQ copied
  into an exam bank copies its picture into `question_media` at copy time (exam pictures stay readable to every
  candidate by hash, as today).

**Storage wiring** (`packages/api/src/storage.ts`, `main.ts`): `learnMediaStorageFromEnv(env)` builds a second
`SupabaseStorage` with the same `SUPABASE_URL` and `SUPABASE_SECRET_KEY` and the bucket `LEARN_MEDIA_BUCKET` (default
`learn-media`), and `ensureBucket()` at boot (made private if missing; a public one stops the API, as today). Without
storage, pictures go to `inline_bytes` and the boot log says so. `assemble()` takes it as `learnMedia?: BlobStore |
null`, separate from `blobs`, so content code can never reach the proctor bucket. `BlobStore` gains an optional
`list(prefix)` (Storage `POST /object/list/<bucket>`) for the reconcile job.

### 3.7 Admin API routes and permissions

No new permission: listing uses `exam:read_key` (like the upload history), changing uses `exam:write` (like bulk
upload and publish). Tag "Practice (staff)", under `/practice-admin/content/media`. Audit through
`service.recordAudit`, words in console `Home.tsx`.

| Route | Body / query | Answer | Who | Refusals | Audit |
|---|---|---|---|---|---|
| `POST /practice-admin/content/media` | `{name, image: base64}` ≤ 5 MiB (`bodyLimit` 7 MB) | 201 `{media: sha256, width, height, bytes, url (signed, 1 h), reused: boolean}` | `exam:write` | 413; 422 `not_an_image`, `svg_not_allowed`, `animated`, `too_large`, `too_detailed`, `bad_shape` | `practice.media_uploaded` |
| `GET /practice-admin/content/media` | `?filter=all\|used\|unused&q=<slug>&cursor=&limit≤100` | `{media: [{sha256, name, width, height, bytes, createdAt, createdBy, uses, drafts, releasedAt, deletesOn, url}], next}` | `exam:read_key` | 400 | |
| `GET /practice-admin/content/media/:sha` | | `{…, uses: [{id, item: {namespace, slug, version}, problemId \| lessonId, key, lockedWith, tier, alt, caption, hidden}], drafts: [{namespace, slug, version}]}` | `exam:read_key` | 404 | |
| `PATCH /practice-admin/content/media/uses/:id` | `{hidden: boolean, reason?: string ≤ 300}` | 200 use | `exam:write` | 404 | `practice.media_hidden` / `practice.media_shown` |
| `DELETE /practice-admin/content/media/:sha` | | 204 | `exam:write` | 404; 409 `in_use` (with the items) | `practice.media_deleted` |
| `GET /practice-admin/content/uploads/:id` (changed) | | each item report gains `media: [{key, sha256, url, alt, width, height, bytes}]` | `exam:read_key` | as today | |

Signed URLs for staff are minted with a 1 h expiry by these routes; console previews use them as plain `<img>`.

### 3.8 Learn UI (`packages/brand`, `packages/web/src/learn`)

Built with the brand kit and tokens (DESIGN-SYSTEM.md §3–§9); no Tailwind or shadcn.

- **Markdown** (`packages/brand/src/markdown.tsx`): new optional props `media?: ReadonlyMap<string, MediaView>` and
  `figureCopy?: {enlarge: string; missing: string; failed: string; retry: string}` (the same pattern as `copy`). A
  paragraph that is only markers becomes `<figure className="md-figure">` (one picture, or a row of several);
  `inline()` turns a marker inside text into `<img className="md-img">`. **Without `media`, markers stay text**: notes,
  discussion posts and Sahayak replies (user text) can never show a picture, so no tracking pixel can get in.
  `![…](…)` stays unsupported.
- **Figure** (`packages/brand/src/figure.tsx` + `figure.css`, exported as `@parikshaa/brand/figure` and
  `figure.css`): `<img>` with `width`/`height` from the API (no layout shift), `loading="lazy"`, `decoding="async"`,
  `alt` from the API; the box keeps `aspect-ratio` with a `--sunk` skeleton while loading. The picture sits on a
  **paper mat** so a diagram drawn on white stays readable on the black default theme: new token `--figure-mat`
  (light `#FFFFFF`, dark `#F1F1EE`) with `--card-line` border, radius 12 (card), 8 px padding; `figcaption` in
  `--ink-3`, 12.5/1.45, at most 68 characters a line. The whole figure is a `<button>` (`aria-label` = "Enlarge: " +
  alt; 40 × 40 px touch minimum is met by the figure itself) that opens the brand `Dialog` with the picture at up to
  the viewport size; Esc and the close button shut it and focus returns to the figure; pinch-zoom is not blocked;
  `prefers-reduced-motion` drops the dialog's scale-in. On error: a dashed `--panel-2` box (DESIGN-SYSTEM §3: locked
  or missing is dashed, never faded) with "Picture did not load" + the alt + **Try again**, which refetches the item
  (a signed URL may have expired) through react-query. Hidden or missing key: the alt in italics.
- **Options** (`packages/web/src/learn/choice.tsx`): `ln-choice-text` renders `inline(option, key, media)`; an option
  that is only a picture gets `.ln-choice-figure` (max 160 px high, the same mat), and its radio's accessible name is
  the letter + alt. Right/wrong marks stay icons + hidden text, not colour alone.
- **Screens:** `LearnWorkspace.tsx` (statement pane, editorial tab), `LearnAptitude.tsx` (stem figures from
  `question.images` looked up in `media` by sha, options, explanation), `LearnLesson.tsx` (body, quiz, explanations),
  `LearnSql.tsx` (stem), `LearnPotd.tsx`; the old practice pages (`packages/web/src/practice/PracticeApp.tsx`,
  `PrepPages.tsx`) pass `media` too. Strings (en, Hinglish, Hindi) beside each screen's copy, e.g.
  `enlarge: ["Enlarge picture", "Picture bada karo", "चित्र बड़ा करें"]`, `failed: ["Picture did not load", "Picture load nahi hui", "चित्र लोड नहीं हुआ"]`.
- **States** (DESIGN-SYSTEM §9): loading (skeleton box of the picture's shape), error (above), offline (a cached
  picture shows; an uncached one shows the alt box with "Waiting for the network"). Phones: pictures scale to the pane
  width; the workspace's problem pane on a phone tab uses the same figure.
- **Budget:** Markdown grows a little (shared chunk); `figure.tsx` + CSS about 2 KB + 1 KB, in the Learn chunk; checked
  by `npm run budget`.

### 3.9 Console (`packages/console`)

- **Bulk upload report** (`BulkUpload.tsx`): each item row gets a "Pictures (5)" disclosure with 64 px thumbnails
  (signed URLs), key, size, and alt in each language; picture problems appear under the gate word **Pictures** in plain
  words. Nothing else in the flow changes.
- **Practice → Pictures** tab (`packages/console/src/components/MediaLibrary.tsx` + `.css`, its own lazy chunk;
  added to the tab list in `Practice.tsx` lines 63–80 for `can.write || can.readKey`): toolbar (filter All / Used /
  Unused, search by item slug), a grid of cards (thumbnail on the same mat, name, W × H, KB, "Used by 3" opening the
  list of items with version, draft/published, tier and lock, "Unused since 2 Dec · deleted on 1 Jan"). Actions:
  **Upload** (`DropZone`, several files, `exam:write`), **Copy reference** (`"media": "<sha256>"` for a bundle
  author), **Open full size**, **Hide on Learn** per use (with a reason; learners see the alt text) and **Delete**
  (only when unused, confirm `Dialog`). Kit `EmptyState`, `SkeletonRows`, `.tabs`; axe clean.
- **For F6 (admin editors):** `MediaPicker` (pick from the library or upload; returns `{key, media}`) and `MediaFields`
  (alt and caption per language, both required) so an item edited in the console gets pictures the same way a bundle
  does.

### 3.10 Cleanup of unused pictures

> **Amended (F3-A7, F3-A12, PLAN D2):** a purge empties the item's `content_versions.media`; `emptyTrash` re-checks
> inside a transaction that no `content_media` row has the `object_key` before deleting the object.

```
upload ──► content_media (released_at = now)
             │ draft made (finishItem)            ──► content_items.media ∋ sha → released_at = NULL
             │ published (replaceUses)            ──► content_media_uses row     → released_at = NULL
             │ draft replaced / new version live / use removed / item deleted
             ▼  no use and no current draft left                              → released_at = now
          30 days ──► hourly sweep: recheck, row out, object key to content_media_trash ──► bucket delete
```

- The hourly retention sweep (`main.ts` `RETENTION_WORKER`) calls a new `sweepContentMedia()` from `assemble()`
  beside `sweepMedia()`: per organisation, `media.sweep(org, now)` then `media.emptyTrash(org, learnMedia)`. It logs
  and audits the count (`practice.media_swept`).
- A picture uploaded but used by no item that passed (a failed item) is released from the start and goes after 30
  days. A still-pending item (runner down) keeps its pictures for at least those 30 days too.
- Console **Delete** is the fast path for one picture (unused only). A takedown of a picture in use: Hide (instant at
  the origin), then publish a version without it, then delete, then purge the CDN copy (§7).
- `npm run media-reconcile -w @parikshaa/api` (new `packages/api/src/media-reconcile-cli.ts`, the `media-move-cli.ts`
  pattern): lists the bucket per organisation prefix and removes objects older than a day with no row; prints counts;
  safe to run again. `media-move-cli.ts` gains the content pictures (inline → bucket).

### 3.11 Storage: where the bytes live

Back of the envelope: launch content of ~5,000 DSA, ~5,000 aptitude and a few hundred lessons; if one item in four
has pictures, averaging two at ~120 KB after re-encoding, that is ~6,000 pictures ≈ **0.7 GB**; the full plan at 10×
is ≈ 7 GB. Reads are many: a busy day of 20k learners viewing ~30 pictures each is ~600k requests, ~70 GB.

| Option | For | Against | Verdict |
|---|---|---|---|
| Postgres `bytea` (today's `question_media`) | Transactional, backed up with the DB, RLS | Grows the database, its backups and PITR by GBs; every read goes VPS → pooler → Postgres; Supabase database size is the expensive quota | Only for dev/CI and as the no-bucket fallback |
| VPS disk (Hostinger KVM 2) | Free, fast through Caddy | One machine: no second API server (ARCHITECTURE §1 wants 2+), staging and production differ, a lost VPS loses the pictures, backups are ours to build | No |
| **Supabase Storage, private bucket** | Already in the code (`SupabaseStorage`, `ensureBucket` refusing public, `BlobStore`), already configured on staging with a key the owner made; durable; same region as the DB; nothing new to buy or sign up for | Egress is metered; the bytes pass through the API on a CDN miss | **Yes now**, with Vercel's CDN in front so origin reads are only misses |
| Cloudflare R2 / AWS S3 + CDN | No egress fee (R2), scale, direct CDN | A new vendor, account and keys for the owner; CSP and same-origin would need a second host | **Later**, behind the same `BlobStore` (a config change); content-addressed keys make it a plain copy |

Supabase's public bucket URLs were rejected: they would put premium and draft pictures one guess from the internet,
need the Supabase host in `img-src`, and the code deliberately refuses public buckets.

---

## 4. Security considerations

1. **Untrusted bytes.** Type from the bytes, never the name or the client's `content-type`; SVG, HTML, XML, PDF and
   anything unknown refused; decompression bombs stopped by reading dimensions from the header before decoding plus
   `sharp({limitInputPixels: 24e6, failOn: "error", sequentialRead: true})`; one decode at a time per process; 10 s
   timeout; existing ZIP limits and path checks unchanged.
2. **Re-encoding** strips EXIF (phone GPS, camera serials), XMP, ICC, comments; defeats polyglots and payloads hidden
   in chunks; output is always our own WebP.
3. **Decoder attack surface on the server** (libvips, libwebp, libpng, libjpeg-turbo): only staff can upload; `sharp`
   pinned in the lockfile and watched by the CI `security` job (`npm audit`); a later step can move decoding into the
   runner's gVisor sandbox if the risk grows (§7).
4. **Serving** same origin, `content-type` from the database, `nosniff`, `CSP: default-src 'none'; sandbox`,
   `Content-Disposition: inline` with a fixed name, `Cross-Origin-Resource-Policy: same-origin`. Pages keep
   `img-src 'self' data: blob:` (no new host).
5. **Access.** Open only for published, public, statement or lesson pictures that are not hidden; everything else
   needs an HMAC signature over `sha|expiry` (constant-time compare, ≤ 12 h). Signed URLs are minted only by the
   service methods that already decide the text's lock (editorial open, lesson not locked, staff). One 404 for every
   refusal.
6. **No external pictures.** `file` must be a bundle path; `media` a hash in the site's library; `![…](…)` is an error;
   the renderer has no image syntax for URLs; user-written Markdown never resolves markers.
7. **RLS.** All three new tables staff-only (tenant isolation + staff policy, 0075 pattern); learners reach bytes only
   through the two SECURITY DEFINER functions (`search_path` pinned, `EXECUTE` only for `parikshaa_app`), the second
   one only after the API checked a signature. Uses reference pictures with `ON DELETE RESTRICT`.
8. **Separate bucket.** `learn-media` is not `proctor-media`: different sensitivity (sealed proctoring photos vs public
   teaching pictures) and retention; separate `BlobStore` instances so a content bug cannot list or delete a
   proctoring photo. The Supabase secret key is project-wide (§7).
9. **Abuse and cost.** Rate limit on the route; CDN absorbs open reads; `CORP` stops other sites from embedding our
   pictures; bundle-level caps bound one upload's CPU.
10. **Audit.** Uploads, hides, deletes and sweeps are audited; the bulk upload audit already records the upload.
11. **Content rights.** Prompts and the review checklist forbid screenshots of other platforms or books, real logos and
    real people's photos; the bundle's originality statement covers pictures (CONTENT-FORMAT §2c gains "pictures are
    our own").
12. **Accessibility is part of safety for learners:** alt required in both languages, failure shows alt, no motion.

---

## 5. Tests

| Kind | File | What |
|---|---|---|
| Unit, pipeline | `packages/api/src/content-media.test.ts` (new) | Fixtures **made in the test** with `sharp` (no binaries in the repo): PNG, JPEG (EXIF GPS + orientation 6), WebP, still GIF → WebP ≤ 1600 px, no EXIF in the output, orientation applied, alpha flattened, same input → same bytes; refused: SVG, SVG named `.png`, HTML with a PNG header (polyglot), animated GIF, APNG, animated WebP, 0 bytes, truncated PNG, 5 MiB + 1, a 100 KB PNG declaring 20000 × 20000 (refused before decode, under 200 ms), 1:10 aspect, encode timeout (fake slow encoder) |
| Unit, refs and rules | `packages/api/src/content-media-refs.test.ts` (new), `content-bundle.test.ts` (changed) | Markers per field and lock place (statement vs editorial vs lesson, most open wins); inline vs block; markers in code fences ignored; M7–M12 messages; ZIP `assets`; `file` with `..` or absolute → item problem; `__MACOSX/._a.png` ignored; single JSON with `file` → message; "an MCQ with pictures passes" replaces line 150; content hash changes when only a picture's bytes change |
| Unit, store | `packages/store/src/content-media.test.ts` (new, pglite, `parikshaa_app`), `migrate.test.ts` | Add and reuse by source hash + pipeline; object vs inline CHECK; `replaceUses` and `setItemMedia` keep `released_at` right; `open()` only for published + public + statement/lesson + not hidden, and stops when the problem is unpublished; `signed()`; RLS: a learner scope and another organisation read nothing; delete refused while used; sweep only after 30 days and never a picture a draft holds; trash emptied through `MemoryBlobs` |
| Unit, URL signer | `packages/api/src/media-url.test.ts` (new) | Round trip; tampered sha, expiry or signature fail; expiry in the past or more than 12 h ahead fails; the six-hour window gives the same URL |
| Route | `packages/api/src/content-uploads.test.ts` (changed, harness `wire()`), `content-media-routes.test.ts` (new) | ZIP with pictures → report with media and thumbnails; publish → `GET /practice/:site/problems/:slug` has `media` with open URLs for the statement and **no** editorial picture until solved, then signed; lesson locked → `media: []`, unlocked → URLs; premium lesson → signed; `textLang=hi-Latn` → Hinglish alt; `GET /api/learn-media/<sha>.webp` 200 with every header in §3.6, 304 on ETag; draft or editorial picture without signature → 404 `no-store`; bad, expired or another picture's signature → 404; hidden use → gone from `media` and from the open route; version rule with a changed picture; admin routes: upload, list, detail, hide, delete (409 in use, 204 unused); permissions (`exam:read_key` lists but cannot upload; a learner's token gets 401/403); `bodyLimit` 413 |
| Edge config | `packages/api/src/vercel-output.test.ts` (changed) | The media route comes before the generic `/api` route, with rewrite caching on; `/api` still `"0"` |
| Storage | `packages/api/src/storage.test.ts` (changed) | `learnMediaStorageFromEnv` bucket name and default; `list(prefix)` paging; `ensureBucket` still refuses public |
| OpenAPI | `packages/api/src/openapi.test.ts` | `npm run openapi` output committed (`docs/openapi.json`) |
| Validator parity | `packages/api/src/content-kit.test.ts` (changed) | `scripts/content-validate.mjs` and the server agree on M1–M5, M7–M11 for the same fixtures; a new sample with pictures (`content/samples/aptitude/apt-logical-next-figure/`) passes |
| Web unit + axe | `packages/web/src/components/Markdown.test.tsx`, `learn/LearnLesson.test.tsx`, `learn/LearnAptitude.test.tsx`, `learn/LearnWorkspace.test.tsx` (changed) | Figure and inline picture with alt, width, height, lazy; no `media` prop → marker stays text (a note cannot show a picture); `![x](https://…)` stays text; enlarge dialog opens, Esc closes, focus returns; error state + Try again refetches; picture options' radios named by letter + alt; Hinglish alt; axe (WCAG 2.2 A/AA) 0 serious/critical in dark and light |
| Console unit + axe | `packages/console/src/components/MediaLibrary.test.tsx` (new), `BulkUpload.test.tsx` (changed), `Practice.test.tsx` | Library states (first time, empty, loading, error), filters, upload (multi), copy reference, hide with reason, delete disabled when used and confirm when unused; report thumbnails and the Pictures gate word; axe on every state |
| E2E | `packages/e2e/tests/content-upload.spec.ts` (extended; Chromium, the existing local-runner setup) | A ZIP built in the test (pictures drawn with `packages/e2e/tests/pictures.ts`' SVG-to-PNG helper): MCQ with stem picture and picture options + a lesson with a figure → console report shows thumbnails, no failures → Publish → Learn aptitude: options are radios named by their alt, the right one checks → lesson figure, enlarge and Esc → switch to Hinglish (F1) and the alt changes → open URL fetch 200 signed-out; a premium lesson picture's URL without signature 404 → console Pictures shows "Used by 2", Delete disabled |
| Visual | `packages/e2e/visual/learn.visual.ts`, `packages/e2e/visual/screens.visual.ts` | New baselines at 1440 and 390, dark and light: lesson with a figure (the mat on black), aptitude with picture options, the enlarge dialog; console Pictures tab. Baselines made the CI way (LEARN-HANDOFF §5 note on fontconfig) |
| Checks | | `npm run check` (alone), `npm run build:clients`, `npm run budget`, `npm run lint:css`, `npm run openapi`; Docker image builds (`sharp` on `node:26-alpine`) |

---

## 6. Slices (build order; each one PR step, pushed, with tracker and handoff updates)

| # | Slice | Files | Done when |
|---|---|---|---|
| F3-S0 | **Plan and format.** Tracker plan entry; CONTENT-FORMAT v1.1 §2d (markers), new §2i "Pictures", §6, §12 row done; `$defs/media`, `media[]` on four schemas, MCQ `images[]` with `file` or `media`, translation text keys (with F1); `node scripts/content-schemas.mjs` | `docs/PREP-TRACKER.md`, `docs/content/CONTENT-FORMAT.md`, `docs/content/schema/*.json`, `packages/api/src/content/schemas.ts` | Schema parity test passes; all 61 samples still pass `content-validate.mjs`; `npm run check` |
| F3-S1 | **Picture pipeline.** `sharp` added to `packages/api` (lockfile); `inspectImage`, `normaliseImage`, `MediaRefused` | `packages/api/package.json`, `package-lock.json`, `packages/api/src/content-media.ts`, `content-media.test.ts` | Unit tests pass; `docker build .` passes and a smoke call encodes inside the alpine image; `npm run check` |
| F3-S2 | **Storage.** Migration 0078; `ContentMediaStore`; `learnMediaStorageFromEnv`, `BlobStore.list`; wiring in `main.ts`/`assemble.ts` | `packages/store/migrations/0078_content_media.sql`, `packages/store/src/content-media.ts`, `index.ts`, `migrate.test.ts`, `content-media.test.ts`; `packages/api/src/storage.ts`, `storage.test.ts`, `main.ts`, `assemble.ts` | Store and migration tests (RLS, CHECKs, functions) pass; staging boot makes `learn-media` private; `npm run check` |
| F3-S3 | **Bundle intake and gates.** `assets` from the ZIP; `collectMedia`; M1–M12 at intake; `content_upload_items.media` → worker → `content_items.built.media` and `.media`; source hashes in the content hash; `MCQ_IMAGES_PASS` removed; validator parity; a sample with pictures | `content-bundle.ts`, `content-uploads.ts`, `content-rules.ts`, `content-media-refs.ts`, `packages/store/src/content-store.ts`; `scripts/content-validate.mjs`; `content/samples/aptitude/apt-logical-next-figure/`; tests | Bundle, rules, store and upload route tests pass; content-kit parity passes; report shows media; `npm run check`, `npm run openapi` |
| F3-S4 | **Serving.** `/api/learn-media/:name`, signer, LRU, rate limit; Vercel route; `/api/media` fallback | `content-media-routes.ts`, `media-url.ts`, `server.ts`, `vercel-output.ts`, `bank-routes.ts`; tests | Route, signer and edge-config tests pass; on staging an open picture is a CDN HIT on the second fetch and a signed one never is; `npm run check`, `npm run openapi` |
| F3-S5 | **Publish and learner API.** Projection `media`; `replaceUses` in `SiteWriter`; `media` in problem, lesson and quiz views with the lock matrix and language; `withMediaAlt` for Sahayak, library and quiz explanations | `content-publish.ts`, `content-uploads.ts`, `practice.ts`, `prep.ts`, `practice-routes.ts`, `prep-routes.ts`, `sahayak.ts`, `library-content.ts`, `packages/core/src/visual.ts`; `packages/web/src/practice/client.ts` types | Lock-matrix route tests pass (§5); `npm run check`, `npm run openapi` |
| F3-S6 | **Learn UI.** Markdown `media`; `Figure` + dialog + mat token; options; the five screens + old practice pages; strings | `packages/brand/src/markdown.tsx`, `figure.tsx`, `figure.css`, `tokens.css`, `package.json` exports; `packages/web/src/learn/*.tsx`, `choice.tsx`, `practice/*.tsx` | Web unit + axe pass; visual baselines added; `npm run check`, `build:clients`, `budget`, `lint:css` |
| F3-S7 | **Console.** Report thumbnails + gate word; Pictures tab; admin routes; `MediaPicker`/`MediaFields` for F6; audit words | `content-media-routes.ts` (admin), `packages/console/src/components/MediaLibrary.tsx`/`.css`, `BulkUpload.tsx`, `Practice.tsx`, `Home.tsx`, `api.ts` | Route + console unit + axe pass; console visual baseline; `npm run check`, `build:clients`, `budget`, `npm run openapi` |
| F3-S8 | **Cleanup.** Release bookkeeping checked end to end; hourly sweep; trash; `media-reconcile` CLI; `media-move` for content pictures; OPERATIONS runbook (takedown, purge) | `assemble.ts`, `main.ts`, `packages/store/src/content-media.ts`, `packages/api/src/media-reconcile-cli.ts`, `media-move-cli.ts`, `packages/api/package.json` scripts, `docs/OPERATIONS.md`, `docs/STAGING.md` | Sweep tests (grace, draft-held, recheck) pass; reconcile is a dry run by default and safe to repeat; `npm run check` |
| F3-S9 | **E2E and launch check.** Extend `content-upload.spec.ts`; staging run with a real bundle; tracker row ✅ | `packages/e2e/tests/content-upload.spec.ts`, `docs/PREP-TRACKER.md`, `docs/LEARN-HANDOFF.md` | E2E passes locally (Chromium) and in CI; owner sees pictures on staging in both languages |
| F3-S10 | **Later, each its own plan entry:** an 800 px rendition + `srcset` for phones; service-worker cache of open pictures; SVG rasterised at upload (only if the owner wants SVG); AVIF output; moving the bucket to R2; decoding inside the sandbox; per-language pictures (F1 Q7) | | When started |

S1 and S2 can go in parallel; S3 needs both; S4 and S5 need S2; S6 needs S5; S7 needs S3 and S4; S8 after S5.

---

## 7. Risks

| Risk | What we do |
|---|---|
| `sharp` is a native dependency (prebuilt libvips for linux-musl on `node:26-alpine`; licence Apache-2.0, libvips LGPL-3.0 as a separate shared library) | S1's done-criteria include the Docker build and a smoke encode in the image; pin in the lockfile; CI audit |
| A big bundle's pictures make the upload request slow on the 2-vCPU VPS | Caps (300 pictures, 5 MiB each, one decode at a time), reuse by source hash; if p95 passes 15 s, move encoding to the worker phase (items wait as `pending` until their pictures are ready) |
| Vercel's caching of external rewrites (header names, query handling, cache tags) does not behave as assumed | Verify in S4 on staging before relying on it; without it, every read hits the VPS and Supabase: add Caddy's cache or move to R2 + CDN sooner |
| A CDN copy outlives a takedown or an unpublish (immutable for a year) | Hide first (origin answers 404 at once), then purge the CDN copy (Vercel cache purge; a per-picture cache tag if supported); runbook in OPERATIONS.md |
| Supabase's secret key reaches every bucket; a content-code bug could touch proctoring photos | Separate `BlobStore` instances with fixed bucket names; tests that content code is wired only to `learn-media`; later a Storage key scoped by RLS policy per bucket |
| `sharp` upgrades change output bytes | The content hash uses source bytes; `pipeline` column lets old and new encodes live side by side; nothing is re-encoded without need |
| Dark theme: diagrams with transparent backgrounds disappear on black | Flatten onto white at encode + paper mat token; visual baselines in dark |
| Alt text written by an AI is vague ("a diagram") | Length and "not the file name" checks; reviewer checklist line; warnings when both languages are equal |
| Words inside pictures cannot be translated | Rule "no words inside pictures; use the caption" (F1 Q7) |
| Pictures copied from other sites or books | Prompts, originality statement, reviewer reads every premium item in full (F6) |
| Phones on slow networks | 1600 px WebP is ~50–200 KB; lazy loading; reserved space; an 800 px rendition in S10 |
| Migration number clash with F1/F2 | Take the next free number at build time |
| A hand-made console problem (not from an upload) has no `media` model | It keeps `question.images` + `/api/media` (exam path) until F6 moves console editing onto content items |

---

## 8. Contract for sibling features

- **F1 (two languages):** add `media[]{key→match, alt, caption}` to the `$defs/text` of `dsa-problem`, `sql-problem`,
  `mcq` and `lesson`; `images[]` matches by `file` or `media`; L-gates cover these paths; F3's M7 reuses
  `REQUIRED_TEXT_LANGUAGES`. The learner API's `textLang` selects alt and caption.
- **F2 (dry runs):** pictures are never a dry run; a DSA item still needs its F2 dry-run visual. Both use the same lock
  words (`statement`, `editorial`, `lesson`), the same "hide shows alt" rule, and `withVisualAlt` / `withMediaAlt`
  side by side in `packages/core/src/visual.ts`.
- **F6 (admin editors):** use `MediaPicker` and `MediaFields`; save pictures into the item's `media[]` by hash, then
  the same publish path writes uses. Deleting an item or a version must go through `ContentMediaStore` so
  `released_at` stays right.

---

## 9. Open questions for the owner

1. **Storage:** pictures in a new private Supabase bucket `learn-media` now (no new account or key), and move to
   Cloudflare R2 only when traffic makes egress matter (recommended)? Or R2 from day one?
2. **SVG:** refuse SVG and ask for PNG exports, with diagrams-from-data going through F2 (recommended); or convert SVG
   to PNG at upload (adds a second native library)?
3. **Animated GIFs:** refuse them and use F2's step-by-step visuals (recommended); or allow them with a click-to-play
   button?
4. **Words inside pictures** (same as F1 Q7): rule "no words in pictures, put them in the translated caption"
   (recommended), or allow a separate picture per language?
5. **Premium and editorial pictures:** short-lived signed links (6–12 hours, recommended), or the simpler "anyone with
   the link" model the exam pictures use today?
6. **Unused pictures:** delete automatically after 30 days (recommended), keep forever, or delete only by hand?
7. **Limits:** 5 MB per file in, at most 1600 px and 1 MB out, at most 20 pictures per item and 300 per bundle: enough
   for the team?
8. **Where pictures come from:** only the team's own drawings and exports (and AI-generated images reviewed by a
   person), never screenshots of other sites, books or apps (recommended)? Who checks them in review?
9. **The old rule:** this feature replaces the "MCQ with a picture fails" rule (your open question 2 of 18 Nov). Agree
   that from F3-S3 such questions pass?

---

## 10. Tracker lines to add (Hinglish, CLAUDE.md "Keep the prep tracker true")

- **Plan: aage kya banega** (next free row, e.g. 142): "**F3: content me tasveerein** (problem statement, MCQ ke
  options aur explanation, lessons): bulk upload ke ZIP se aur console ke naye Pictures tab se; har tasveer ki jaanch
  (sirf PNG/JPEG/WebP, SVG aur animation nahi, size/dimension ki seema), sharp se dobara WebP me (metadata hata kar),
  private Supabase bucket `learn-media` me; `[[img:key]]` marker; alt text English + Hinglish dono zaroori; public
  tasveer CDN se, baaki signed link se; 30 din bina istemaal ke apne aap delete. Kyun: owner (29 Nov 2026) 'questions me
  images ki need ho vo bhi upload karna'. Blueprint: section 15 (Content). Done jab: F3-S9 ka e2e hara aur staging par
  dono bhasha me tasveerein dikhen."
- **Status, section 10 Content**, new row: "Content me tasveerein (statement, MCQ options, lessons) | ⬜ → 🟡 → ✅ |
  `api/src/content-media*.ts`, migration 0078, `brand/src/figure.tsx`, console `MediaLibrary.tsx` | …" and update the
  "Ek nazar me" counts in the same PR.
- **Faisle:** "Tasveerein Supabase Storage (private `learn-media`) me, R2 baad me"; "SVG aur animated tasveer nahi
  (dry run F2 se)"; "premium/editorial tasveer signed link (6–12 ghante) se" — each once the owner answers §9.
- **Ruka hua kaam:** §9 ke sawaal (koi naya key nahi chahiye: staging par `SUPABASE_URL` aur `SUPABASE_SECRET_KEY`
  pehle se hain; bucket API khud banati hai).
