#!/usr/bin/env bash
# The content import's first job (.github/workflows/content-import.yml;
# docs/STAGING.md, "Content import"): the import goes ahead only while no
# deploy of the API (deploy-api.yml) is running or waiting.
#
# The import's job shares deploy-api.yml's concurrency group, so the two never
# work on the machine at once. But GitHub keeps one waiting run per group and
# cancels the one that waited before: an import queued behind a running deploy
# would cancel a deploy waiting there (that commit then reaches the machine
# only with the next push), and a push while the import waits would cancel the
# import, with no word to whoever started it. So the import's job is queued
# only when no deploy is there to cancel or to be cancelled by. Once it runs,
# a push waits for it.
#
# For production two more things have to hold: the site was typed twice (its name goes in CONFIRM too, as org/site),
# and this very commit passed staging's whole acceptance suite. Learners see production at once, and publishing has no
# undo beyond another version.
#
#   GH_TOKEN  the job's own token (actions: read)
#   REPO      owner/name (github.repository)
#   TARGET    staging (or unset), or production; for production also:
#   SHA       the commit to import from
#   ORG, SITE where to, and CONFIRM the same again, as org/site
set -euo pipefail

die() { printf '::error::%s\n' "$*" >&2; exit 1; }

[[ -n "${GH_TOKEN:-}" ]] || die "GH_TOKEN is needed to read deploy-api.yml's runs."
REPO="${REPO:-}"
[[ "$REPO" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || die "REPO must be owner/name, not '$REPO'."

TARGET="${TARGET:-staging}"
case "$TARGET" in
  staging) ;;
  production)
    SHA="${SHA:-}"
    [[ "$SHA" =~ ^[0-9a-f]{40}$ ]] || die "SHA must be a full commit SHA, not '$SHA'."
    [[ -n "${ORG:-}" && -n "${SITE:-}" && "${CONFIRM:-}" == "$ORG/$SITE" ]] ||
      die "Not imported: this is production. Type where it goes once more in confirm, as org/site: '${ORG:-}/${SITE:-}', if that is what you mean."
    passed="$(gh api "repos/$REPO/actions/workflows/staging-acceptance.yml/runs?head_sha=$SHA&status=success&per_page=1" --jq '.workflow_runs | length')" ||
      die "Could not read staging-acceptance.yml's runs: try the import again."
    [[ "$passed" =~ ^[1-9][0-9]*$ ]] ||
      die "Not imported: this commit has not passed Staging acceptance. Production takes only what staging has shown to work: wait for that run to go green, or run it, then import."
    echo "Production, $ORG/$SITE: this commit passed Staging acceptance."
    ;;
  *) die "TARGET must be staging or production, not '$TARGET'." ;;
esac

# The newest runs first: one not completed yet is queued, waiting, pending or in progress.
busy="$(gh api "repos/$REPO/actions/workflows/deploy-api.yml/runs?per_page=50" --jq '[.workflow_runs[] | select(.status != "completed")] | length')" ||
  die "Could not read deploy-api.yml's runs: try the import again."
[[ "$busy" =~ ^[0-9]+$ ]] || die "Could not read deploy-api.yml's runs (got '$busy'): try the import again."
if ((busy > 0)); then
  die "Not imported: a deploy of the API (deploy-api.yml) is running or waiting. Run the content import again once it has finished: started now, it would cancel a waiting deploy, or a deploy would cancel it."
fi
echo "No deploy of the API is running or waiting: the import goes ahead."
