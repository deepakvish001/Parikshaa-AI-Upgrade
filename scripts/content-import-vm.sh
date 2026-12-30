#!/usr/bin/env bash
# The content import on the API's machine (docs/STAGING.md, "Content import"),
# run by scripts/content-import.sh over SSH once ~/parikshaa is at the commit:
#
#   sudo ./scripts/content-import-vm.sh --sha <commit> --org parikshaa --site demo \
#        [--gates produce|full] [--concurrency 1-4] [--publish]
#        [--reproject import|dry-run|only|extras-dry-run|extras-only]
#        [--visuals dry-run|write [--visuals-limit N]] S0 S1 S2
#
# A stage is a folder of content/launch: S0, S1, … of DSA and CP, M0 to M14 of
# Machine Learning and AI, F0 to F13 of FDE Problems, D0 to D10 of LLD Problems,
# H0 to H10 of HLD Problems, SQL, or a track or bundle by its name (the list is at `folders=()` below).
# PROJECTS is content/projects, Learn's projects; LABS is content/labs, its labs.
#
# --reproject dry-run runs only packages/api/dist/content-reproject-cli.js, a
# dry run: it counts the live rows whose text or Hinglish this commit would
# write again (plan 142p, 142r, lane 1A, H3) and changes nothing, the running
# API's version not asked. --reproject only writes them (--write) and imports
# no stage. Both ignore the stages named. import (the default) is the import.
# --reproject extras-dry-run and extras-only do the same for the live DSA and
# SQL problems' level and extras alone (the CLI's --extras; TP1 lane L4a,
# migration 0100, content-reproject-extras.ts): a count, then the write. Their
# Hinglish is in the rows' texts in other languages: run only as well.
#
# --visuals dry-run runs only packages/api/dist/content-visuals-cli.js (plan
# P04, lane 2B): each kept DSA problem's traced dry run built on the content
# gates' runner and checked, nothing stored. --visuals write stores them in
# each item's built (only where the item is still the version read).
# --visuals-limit N builds at most N items this run; --concurrency N sets the
# items at once, as for the import. Neither imports a stage nor asks the
# running API's version: nothing the API reads changes until publishing (lane
# 3A) writes the learners' rows.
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

sha="" org="" site="" gates="full" concurrency="" reproject="import" visuals="" visuals_limit="" publish=() stages=()
while (($# > 0)); do
  case "$1" in
    --sha) sha="${2:-}"; shift 2 ;;
    --org) org="${2:-}"; shift 2 ;;
    --site) site="${2:-}"; shift 2 ;;
    --gates) gates="${2:-}"; shift 2 ;;
    --concurrency) [[ "${2:-}" =~ ^[1-4]$ ]] || die "--concurrency is 1 to 4, not '${2:-}'"; concurrency="$2"; shift 2 ;;
    --publish) publish=(--publish); shift ;;
    --reproject) reproject="${2:-}"; shift 2 ;;
    --visuals) visuals="${2:-}"; shift 2 ;;
    --visuals-limit) [[ "${2:-}" =~ ^[1-9][0-9]{0,4}$ ]] || die "--visuals-limit is a whole number from 1 to 99999, not '${2:-}'"; visuals_limit="$2"; shift 2 ;;
    -h | --help) sed -n '2,51p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --*) die "unknown option: $1" ;;
    *) stages+=("$1"); shift ;;
  esac
done

[[ "$sha" =~ ^[0-9a-f]{40}$ ]] || die "--sha must be a full commit SHA"
[[ "$org" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--org must be a slug"
[[ "$site" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--site must be a slug"
[[ "$gates" == produce || "$gates" == full ]] || die "--gates is produce or full"
case "$reproject" in import | dry-run | only | extras-dry-run | extras-only) ;; *) die "--reproject is import, dry-run, only, extras-dry-run or extras-only" ;; esac
[[ -z "$visuals" || "$visuals" == dry-run || "$visuals" == write ]] || die "--visuals is dry-run or write"
[[ -z "$visuals" || "$reproject" == import ]] || die "--visuals and --reproject dry-run|only|extras-* are separate runs"
[[ -z "$visuals_limit" || -n "$visuals" ]] || die "--visuals-limit goes with --visuals"
[[ "$reproject" != import || -n "$visuals" ]] || ((${#stages[@]} > 0)) || die "name at least one stage, e.g. S0 S1 S2"
folders=() mounts=(-v "$REPO/content/launch:/content:ro") projects=no labs=no
for s in "${stages[@]}"; do
  # Projects belong to no stage of the course: their bundle is content/projects.
  if [[ "$s" == PROJECTS ]]; then
    [[ -f "$REPO/content/projects/manifest.json" ]] || die "content/projects has no manifest.json at this commit"
    folders+=("/projects") projects=yes
    mounts+=(-v "$REPO/content/projects:/projects:ro")
    continue
  fi
  if [[ "$s" == LABS ]]; then
    [[ -f "$REPO/content/labs/manifest.json" ]] || die "content/labs has no manifest.json at this commit"
    folders+=("/labs") labs=yes
    mounts+=(-v "$REPO/content/labs:/labs:ro")
    continue
  fi
  [[ "$s" =~ ^(S[0-9]{1,2}|W[0-9]{1,2}|SQL|C|CPP|JAVA|PYTHON|JAVASCRIPT|MATHS|NUMPY|PANDAS|CONCURRENCY|SHELL|CLASSICS|M[0-9]|M1[0-4]|F[0-9]|F1[0-3]|D[0-9]|D10|H[0-9]|H10|APTITUDE|CORECS|CODEQUIZ|PLANS|COMPANIES)$ ]] || die "a stage is S0, S1, …, W0, W1, …, SQL, a track (C, CPP, JAVA, PYTHON, JAVASCRIPT, MATHS, NUMPY, PANDAS, CONCURRENCY, SHELL, CLASSICS, M0 to M14 of Machine Learning, F0 to F13 of FDE Problems, D0 to D10 of LLD Problems, or H0 to H10 of HLD Problems), APTITUDE, CORECS, CODEQUIZ, PLANS, COMPANIES, PROJECTS or LABS, not $s"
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
# - for --reproject extras-only, a problem's level and extras (TP1 lane L4a, migration 0100): an API from before
#   publishes a DSA or SQL problem with none. The function that works them out, extrasOf, is in content-publish.js.
# - for the stage PROJECTS, a project's own rows (migration 0155): an API from before has no page to show them. It has
#   learn-projects.js from then on. For LABS (migration 0156) it is learn-labs.js.
# A dry run of the re-projection (--reproject dry-run, extras-dry-run) changes nothing, so it does not ask; nor do the
# traced dry runs (--visuals), which write only the items' built, read by publishing alone.
if [[ "$reproject" != dry-run && "$reproject" != extras-dry-run && -z "$visuals" ]]; then
  reads='const fs = require("node:fs"); fs.accessSync("packages/api/dist/test-sets.js"); const publish = fs.readFileSync("packages/api/dist/content-publish.js", "utf8"); if (!publish.includes("storeHandsOn") || !publish.includes("stripVizMarkers") || !publish.includes("overlaysOf")) process.exit(1);'
  [[ "$projects" == no ]] || reads+=' fs.accessSync("packages/api/dist/learn-projects.js");'
  [[ "$labs" == no ]] || reads+=' fs.accessSync("packages/api/dist/learn-labs.js");'
  [[ "$reproject" != extras-only ]] || reads+=' if (!publish.includes("extrasOf")) process.exit(1);'
  api="$("${compose[@]}" ps -q --status running api)"
  [[ -n "$api" ]] || die "Not imported: the API is not running on this machine. Deploy it (Actions → Deploy API (VM)), then import."
  "${compose[@]}" exec -T api node -e "$reads" >/dev/null 2>&1 ||
    die "Not imported: the running API is older than this import and cannot read what it writes: tests kept in storage (packages/api/dist/test-sets.js), or a lesson whose hands-on tests are kept there (plan 142o, storeHandsOn in packages/api/dist/content-publish.js), or it publishes text other than the import's (plan 142p, stripVizMarkers; plan H3, overlaysOf in packages/api/dist/content-publish.js; for extras-only, TP1 L4a, extrasOf there; for PROJECTS, packages/api/dist/learn-projects.js; for LABS, learn-labs.js). Deploy this commit first (Actions → Deploy API (VM)), then import: nothing was changed."
fi

echo "Building the API's image at ${sha:0:12}"
"${compose[@]}" build --quiet api

# What an earlier run left behind: a run cut off by its job's timeout, or cancelled, loses its SSH session, and its
# container works on, taking this run's items with its own older code (staging, 25 Dec 2026: the import of S0-S8,
# cancelled at 10:04, was still checking S10 two hours later). Only the one-off containers of these three programs:
# the workflow holds the machine for one import at a time, so one found here is nobody's.
for id in $(docker ps --quiet --no-trunc --filter label=com.docker.compose.oneoff=True --filter label=com.docker.compose.service=api); do
  runs="$(docker inspect --format '{{.Path}} {{join .Args " "}} since {{.State.StartedAt}}' "$id" 2>/dev/null || true)"
  [[ "$runs" =~ packages/api/dist/content-(import|reproject|visuals)-cli\.js ]] || continue
  echo "Removing an earlier run's container, ${id:0:12}: $runs"
  docker rm --force "$id" >/dev/null || true
done

# This run's own items at once, over the settings file's (importRunner in content-import.ts).
chosen=()
[[ -z "$concurrency" ]] || chosen=(-e IMPORT_CONCURRENCY="$concurrency")

# Only the DSA editorials' traced dry runs (content-visuals-cli.js): a dry run, or the write, and no stage.
if [[ -n "$visuals" ]]; then
  flags=()
  [[ "$visuals" == dry-run ]] || flags+=(--write)
  [[ -z "$visuals_limit" ]] || flags+=(--limit "$visuals_limit")
  echo "Building the traced dry runs of $org (${visuals}${visuals_limit:+, at most $visuals_limit items}${concurrency:+, $concurrency at once}; the stages named are not imported)"
  set +e
  "${compose[@]}" run --rm --no-deps -T "${chosen[@]}" api node packages/api/dist/content-visuals-cli.js --org "$org" "${flags[@]}"
  code=$?
  set -e
  exit "$code"
fi

# Only the live rows' text and Hinglish (content-reproject-cli.js), or with extras-* only the live DSA and SQL
# problems' level and extras (its --extras): a dry run, or the write, and no stage.
if [[ "$reproject" != import ]]; then
  flags=()
  [[ "$reproject" != extras-* ]] || flags+=(--extras)
  [[ "$reproject" == dry-run || "$reproject" == extras-dry-run ]] || flags+=(--write)
  echo "Re-projecting the live rows of $org (${reproject}; the stages named are not imported)"
  set +e
  "${compose[@]}" run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org "$org" "${flags[@]}"
  code=$?
  set -e
  exit "$code"
fi

echo "Importing ${stages[*]} into $org/$site (gates $gates${concurrency:+, $concurrency at once}${publish[*]:+, publish})"
set +e
"${compose[@]}" run --rm --no-deps -T \
  "${mounts[@]}" \
  -e IMPORT_COMMIT="$sha" "${chosen[@]}" \
  api node packages/api/dist/content-import-cli.js \
  --org "$org" --site "$site" --gates "$gates" "${publish[@]}" "${folders[@]}"
code=$?
set -e
exit "$code"
