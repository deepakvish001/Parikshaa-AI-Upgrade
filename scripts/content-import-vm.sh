#!/usr/bin/env bash
# The content import on the API's machine (docs/STAGING.md, "Content import"),
# run by scripts/content-import.sh over SSH once ~/parikshaa is at the commit:
#
#   sudo ./scripts/content-import-vm.sh --sha <commit> --org parikshaa --site demo \
#        [--gates produce|full] [--concurrency 1-4] [--publish] [--reproject import|dry-run|only] S0 S1 S2
#
# --reproject dry-run runs only packages/api/dist/content-reproject-cli.js, a
# dry run: it counts the live rows whose text or Hinglish this commit would
# write again (plan 142p, 142r, lane 1A, H3) and changes nothing, the running
# API's version not asked. --reproject only writes them (--write) and imports
# no stage. Both ignore the stages named. import (the default) is the import.
#
# It checks the checkout is at that commit, builds the API's image at it
# (Docker's cache makes that quick when only content changed: the image has
# no content/ folder), and runs packages/api/dist/content-import-cli.js in a
# one-off container of that image, with the API's own settings (the database,
# the runner and its token, and the content lane's CONTENT_RUNNER_URL and
# CONTENT_GATE_CONCURRENCY when set, from the settings file) and content/launch mounted
# read-only. --concurrency N sets this run's items at once (IMPORT_CONCURRENCY,
# on either runner; without it the settings file's, and 1 on the learners'
# runner). The running API is not restarted, so it must already read what the
# import writes: tests kept in storage (test-sets.ts; an API from before
# answers every such problem "no tests"), and a lesson draft whose item holds
# a hands-on task's stored set in place of its tests (plan 142o, storeHandsOn
# in content-publish.ts; an API from before fails publishing it). The import
# keeps sets over 64 KiB there and first moves there what earlier runs kept
# inline, then writes the live rows' text again as publishing writes it now
# (plan 142p, content-reproject.ts), so the API must write the same text. It
# stops before anything changes when the API is not running or is older than
# that: deploy first. The CLI prints the report; its exit code is this
# script's: 1 when any item failed.
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="${ENV_FILE:-/etc/parikshaa.env}"

die() { printf '%s\n' "$*" >&2; exit 2; }

sha="" org="" site="" gates="full" concurrency="" reproject="import" publish=() stages=()
while (($# > 0)); do
  case "$1" in
    --sha) sha="${2:-}"; shift 2 ;;
    --org) org="${2:-}"; shift 2 ;;
    --site) site="${2:-}"; shift 2 ;;
    --gates) gates="${2:-}"; shift 2 ;;
    --concurrency) [[ "${2:-}" =~ ^[1-4]$ ]] || die "--concurrency is 1 to 4, not '${2:-}'"; concurrency="$2"; shift 2 ;;
    --publish) publish=(--publish); shift ;;
    --reproject) reproject="${2:-}"; shift 2 ;;
    -h | --help) sed -n '2,33p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --*) die "unknown option: $1" ;;
    *) stages+=("$1"); shift ;;
  esac
done

[[ "$sha" =~ ^[0-9a-f]{40}$ ]] || die "--sha must be a full commit SHA"
[[ "$org" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--org must be a slug"
[[ "$site" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--site must be a slug"
[[ "$gates" == produce || "$gates" == full ]] || die "--gates is produce or full"
[[ "$reproject" == import || "$reproject" == dry-run || "$reproject" == only ]] || die "--reproject is import, dry-run or only"
[[ "$reproject" != import ]] || ((${#stages[@]} > 0)) || die "name at least one stage, e.g. S0 S1 S2"
folders=()
for s in "${stages[@]}"; do
  [[ "$s" =~ ^S[0-9]{1,2}$ ]] || die "a stage is S0, S1, …, not $s"
  [[ -f "$REPO/content/launch/$s/manifest.json" ]] || die "content/launch/$s has no manifest.json at this commit"
  folders+=("/content/$s")
done
[[ -r "$ENV_FILE" ]] || die "$ENV_FILE is missing: set the machine up first (scripts/setup-server.sh)"

# The checkout is the one asked for (git as root in a checkout another user owns).
head="$(git -c safe.directory="$REPO" -C "$REPO" rev-parse HEAD)"
[[ "$head" == "$sha" ]] || die "$REPO is at $head, not $sha: check the commit out first"

compose=(docker compose --project-directory "$REPO" --env-file "$ENV_FILE")
# The database on Supabase (docs/STAGING.md): as setup-server.sh starts the API.
if grep -q "^DATABASE_URL='postgres" "$ENV_FILE"; then
  compose+=(-f "$REPO/docker-compose.yml" -f "$REPO/deploy/vm/external-db.yml")
fi

# The running API reads what the import writes: a deploy that stopped (staging, 2 Dec 2026: the database went
# read-only mid-deploy) leaves an older one serving, and so does a rollback. The import's own image has both:
# - tests kept in storage (test-sets.js, PR #130): an API from before answers such a problem "no tests";
# - a lesson draft whose item holds a hands-on task's stored set in place of its tests (plan 142o, written at the
#   check and by the move, the import's first step): an API from before reads every task's tests and fails
#   publishing it from the console (a 500, the items before it in that publish live with no place in their track).
#   The function that writes them, storeHandsOn, is in content-publish.js from then on (tsc keeps the name).
# - the live rows' text as publishing writes it now (plan 142p, written by the import after the move): a lesson's
#   dry run as a numbered list, solution code without `// viz:` markers. An API from before writes the earlier text
#   at its next publish, and its language rule compares a lesson's new version, in the earlier text, with a body
#   written here. The function that strips the markers, stripVizMarkers, is in content-publish.js from then on.
# - the loop's state in a dry run, a table visual as a table, a lesson's callouts, and every row's texts in other
#   languages (plan 142r, lane 1A, plan H3, written by the import after the move): an API from before writes the
#   earlier text and no Hinglish (`translations = {}`) at its next publish. The function that makes the texts in other
#   languages, overlaysOf, is in content-publish.js from then on.
# A dry run of the re-projection (--reproject dry-run) changes nothing, so it does not ask.
if [[ "$reproject" != dry-run ]]; then
  reads='const fs = require("node:fs"); fs.accessSync("packages/api/dist/test-sets.js"); const publish = fs.readFileSync("packages/api/dist/content-publish.js", "utf8"); if (!publish.includes("storeHandsOn") || !publish.includes("stripVizMarkers") || !publish.includes("overlaysOf")) process.exit(1);'
  api="$("${compose[@]}" ps -q --status running api)"
  [[ -n "$api" ]] || die "Not imported: the API is not running on this machine. Deploy it (Actions → Deploy API (VM)), then import."
  "${compose[@]}" exec -T api node -e "$reads" >/dev/null 2>&1 ||
    die "Not imported: the running API is older than this import and cannot read what it writes: tests kept in storage (packages/api/dist/test-sets.js), or a lesson whose hands-on tests are kept there (plan 142o, storeHandsOn in packages/api/dist/content-publish.js), or it publishes text other than the import's (plan 142p, stripVizMarkers; plan H3, overlaysOf in packages/api/dist/content-publish.js). Deploy this commit first (Actions → Deploy API (VM)), then import: nothing was changed."
fi

echo "Building the API's image at ${sha:0:12}"
"${compose[@]}" build --quiet api

# Only the live rows' text and Hinglish (content-reproject-cli.js): a dry run, or the write, and no stage.
if [[ "$reproject" != import ]]; then
  write=()
  [[ "$reproject" == dry-run ]] || write=(--write)
  echo "Re-projecting the live rows of $org (${reproject}; the stages named are not imported)"
  set +e
  "${compose[@]}" run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org "$org" "${write[@]}"
  code=$?
  set -e
  exit "$code"
fi

# This run's own items at once, over the settings file's (importRunner in content-import.ts).
chosen=()
[[ -z "$concurrency" ]] || chosen=(-e IMPORT_CONCURRENCY="$concurrency")

echo "Importing ${stages[*]} into $org/$site (gates $gates${concurrency:+, $concurrency at once}${publish[*]:+, publish})"
set +e
"${compose[@]}" run --rm --no-deps -T \
  -v "$REPO/content/launch:/content:ro" \
  -e IMPORT_COMMIT="$sha" "${chosen[@]}" \
  api node packages/api/dist/content-import-cli.js \
  --org "$org" --site "$site" --gates "$gates" "${publish[@]}" "${folders[@]}"
code=$?
set -e
exit "$code"
