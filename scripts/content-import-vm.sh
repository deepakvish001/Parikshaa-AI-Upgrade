#!/usr/bin/env bash
# The content import on the API's machine (docs/STAGING.md, "Content import"),
# run by scripts/content-import.sh over SSH once ~/parikshaa is at the commit:
#
#   sudo ./scripts/content-import-vm.sh --sha <commit> --org parikshaa --site demo \
#        [--gates produce|full] [--concurrency 1-4] [--publish] S0 S1 S2
#
# It checks the checkout is at that commit, builds the API's image at it
# (Docker's cache makes that quick when only content changed: the image has
# no content/ folder), and runs packages/api/dist/content-import-cli.js in a
# one-off container of that image, with the API's own settings (the database,
# the runner and its token, and the content lane's CONTENT_RUNNER_URL and
# CONTENT_GATE_CONCURRENCY when set, from the settings file) and content/launch mounted
# read-only. --concurrency N sets this run's items at once (IMPORT_CONCURRENCY,
# on either runner; without it the settings file's, and 1 on the learners'
# runner). The running API is not restarted. The CLI prints the report; its
# exit code is this script's: 1 when any item failed.
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="${ENV_FILE:-/etc/parikshaa.env}"

die() { printf '%s\n' "$*" >&2; exit 2; }

sha="" org="" site="" gates="full" concurrency="" publish=() stages=()
while (($# > 0)); do
  case "$1" in
    --sha) sha="${2:-}"; shift 2 ;;
    --org) org="${2:-}"; shift 2 ;;
    --site) site="${2:-}"; shift 2 ;;
    --gates) gates="${2:-}"; shift 2 ;;
    --concurrency) [[ "${2:-}" =~ ^[1-4]$ ]] || die "--concurrency is 1 to 4, not '${2:-}'"; concurrency="$2"; shift 2 ;;
    --publish) publish=(--publish); shift ;;
    -h | --help) sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --*) die "unknown option: $1" ;;
    *) stages+=("$1"); shift ;;
  esac
done

[[ "$sha" =~ ^[0-9a-f]{40}$ ]] || die "--sha must be a full commit SHA"
[[ "$org" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--org must be a slug"
[[ "$site" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "--site must be a slug"
[[ "$gates" == produce || "$gates" == full ]] || die "--gates is produce or full"
((${#stages[@]} > 0)) || die "name at least one stage, e.g. S0 S1 S2"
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

echo "Building the API's image at ${sha:0:12}"
"${compose[@]}" build --quiet api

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
