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
#   GH_TOKEN  the job's own token (actions: read)
#   REPO      owner/name (github.repository)
set -euo pipefail

die() { printf '::error::%s\n' "$*" >&2; exit 1; }

[[ -n "${GH_TOKEN:-}" ]] || die "GH_TOKEN is needed to read deploy-api.yml's runs."
REPO="${REPO:-}"
[[ "$REPO" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || die "REPO must be owner/name, not '$REPO'."

# The newest runs first: one not completed yet is queued, waiting, pending or in progress.
busy="$(gh api "repos/$REPO/actions/workflows/deploy-api.yml/runs?per_page=50" --jq '[.workflow_runs[] | select(.status != "completed")] | length')" ||
  die "Could not read deploy-api.yml's runs: try the import again."
[[ "$busy" =~ ^[0-9]+$ ]] || die "Could not read deploy-api.yml's runs (got '$busy'): try the import again."
if ((busy > 0)); then
  die "Not imported: a deploy of the API (deploy-api.yml) is running or waiting. Run the content import again once it has finished: started now, it would cancel a waiting deploy, or a deploy would cancel it."
fi
echo "No deploy of the API is running or waiting: the import goes ahead."
