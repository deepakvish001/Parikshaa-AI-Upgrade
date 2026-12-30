#!/usr/bin/env bash
# The content import's step on GitHub's runner (.github/workflows/content-import.yml;
# docs/STAGING.md, "Content import"). Like deploy-api.yml, it logs in to the
# API's machine, brings ~/parikshaa to this commit, and there runs
# scripts/content-import-vm.sh, which imports content/launch/<stage> for each
# stage into the practice site and prints the report. It fails when any item
# failed.
#
# Everything comes from the environment, which the workflow fills from its
# inputs and the environment's existing secrets and variables:
#
#   SHA             the commit to import from (github.sha)
#   FETCH_TOKEN     the job's own read-only token, for git fetch (over SSH's input, never a command line)
#   STAGES          stage folders under content/launch, e.g. "S0 S1 S2", or "M0 M1" (Machine Learning and AI, M0 to M14)
#   PUBLISH         true: publish every item that passed. false: check and keep drafts only
#   GATES           produce (repository content its lane validated) or full
#   CONCURRENCY     items checked at once: 1 to 4, or settings (or unset) for the machine's own
#   REPROJECT       import (or unset): the import. dry-run: only count what re-projecting the live rows would write.
#                   only: re-project the live rows and import no stage (scripts/content-import-vm.sh --reproject)
#                   extras-dry-run, extras-only: the same for the live DSA and SQL problems' level and extras alone
#                   (content-reproject-cli.js --extras; TP1 lane L4a, migration 0100)
#   VISUALS         none (or unset): as above. dry-run: only build the DSA editorials' traced dry runs and report.
#                   write: build and store them (scripts/content-import-vm.sh --visuals; no stage imported)
#   VISUALS_LIMIT   with VISUALS: build at most this many items this run (empty: every item not built yet)
#   ORG, SITE       the organisation and its practice site (parikshaa, demo)
#   VM_SSH_KEY, VM_HOST, VM_USER, VM_KNOWN_HOSTS   as for deploy-api.yml
#
# Every input is checked here before it reaches the machine's shell: a stage
# is capital letters and digits (which folders there are, content-import-vm.sh
# knows: until 25 December 2026 this asked for S<number>, and refused SQL and
# every track the machine's script takes), the organisation and site are slugs, the commit is a SHA, the
# concurrency a digit from 1 to 4.
set -euo pipefail

die() { printf '::error::%s\n' "$*" >&2; exit 1; }

missing=""
for name in VM_SSH_KEY VM_HOST VM_USER VM_KNOWN_HOSTS FETCH_TOKEN; do
  [[ -n "${!name:-}" ]] || missing="$missing $name"
done
[[ -z "$missing" ]] || die "Not imported: set$missing in this environment (docs/STAGING.md)."

SHA="${SHA:-}"
[[ "$SHA" =~ ^[0-9a-f]{40}$ ]] || die "SHA must be a full commit SHA, not '$SHA'."
ORG="${ORG:-parikshaa}"
SITE="${SITE:-demo}"
[[ "$ORG" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "org must be a slug (lowercase letters, digits, hyphens), not '$ORG'."
[[ "$SITE" =~ ^[a-z0-9][a-z0-9-]{1,62}$ ]] || die "site must be a slug (lowercase letters, digits, hyphens), not '$SITE'."
GATES="${GATES:-produce}"
[[ "$GATES" == produce || "$GATES" == full ]] || die "gates must be produce or full, not '$GATES'."
case "${PUBLISH:-false}" in
  true) publish=(--publish) ;;
  false) publish=() ;;
  *) die "publish must be true or false, not '${PUBLISH:-}'." ;;
esac
# More than one at a time takes the learners' runner slots (docs/STAGING.md, 2a).
case "${CONCURRENCY:-settings}" in
  settings) concurrency=() ;;
  [1-4]) concurrency=(--concurrency "$CONCURRENCY") ;;
  *) die "concurrency must be settings or 1 to 4, not '${CONCURRENCY:-}'." ;;
esac
REPROJECT="${REPROJECT:-import}"
case "$REPROJECT" in
  import | dry-run | only | extras-dry-run | extras-only) ;;
  *) die "reproject must be import, dry-run, only, extras-dry-run or extras-only, not '$REPROJECT'." ;;
esac
VISUALS="${VISUALS:-none}"
[[ "$VISUALS" == none || "$VISUALS" == dry-run || "$VISUALS" == write ]] || die "visuals must be none, dry-run or write, not '$VISUALS'."
VISUALS_LIMIT="${VISUALS_LIMIT:-}"
[[ -z "$VISUALS_LIMIT" || "$VISUALS_LIMIT" =~ ^[1-9][0-9]{0,4}$ ]] || die "visuals_limit must be empty or a whole number from 1 to 99999, not '$VISUALS_LIMIT'."
[[ "$VISUALS" == none || "$REPROJECT" == import ]] || die "Choose reproject or visuals, not both: run the workflow once for each."
visuals=()
if [[ "$VISUALS" != none ]]; then
  visuals=(--visuals "$VISUALS")
  [[ -z "$VISUALS_LIMIT" ]] || visuals+=(--visuals-limit "$VISUALS_LIMIT")
fi
read -r -a stages <<<"${STAGES:-}"
((${#stages[@]} > 0)) || die "Name at least one stage, e.g. S0 S1 S2."
for s in "${stages[@]}"; do
  [[ "$s" =~ ^[A-Z][A-Z0-9]{0,15}$ ]] || die "A stage is a folder of content/launch (S0, M0, SQL, PYTHON, …), PROJECTS or LABS, not '$s'."
done
[[ "$VM_USER" =~ ^[a-z_][a-z0-9_-]{0,31}$ ]] || die "VM_USER must be a user name."
[[ "$VM_HOST" =~ ^[A-Za-z0-9.:-]+$ ]] || die "VM_HOST must be a host name or address."

install -m 700 -d ~/.ssh
printf '%s\n' "$VM_SSH_KEY" >~/.ssh/id_deploy && chmod 600 ~/.ssh/id_deploy
printf '%s\n' "$VM_KNOWN_HOSTS" >~/.ssh/known_hosts

# On the machine: fetch this commit with the token (read from SSH's input,
# into git's environment only), check it out, then the import as root (the
# settings file and Docker are root's).
remote="set -e; read -r token; cd ~/parikshaa
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=http.https://github.com/.extraheader \
  GIT_CONFIG_VALUE_0=\"AUTHORIZATION: basic \$(printf 'x-access-token:%s' \"\$token\" | base64 -w0)\" \
  git fetch --quiet origin '$SHA'
unset token
git checkout --quiet --detach '$SHA'
sudo ./scripts/content-import-vm.sh --sha '$SHA' --org '$ORG' --site '$SITE' --gates '$GATES' ${concurrency[*]:-} ${publish[*]:-} --reproject '$REPROJECT'${visuals[*]:+ ${visuals[*]}} ${stages[*]} </dev/null"

if [[ "$VISUALS" != none ]]; then
  echo "Building the traced dry runs of $ORG at ${SHA:0:12} (${VISUALS}${VISUALS_LIMIT:+, at most $VISUALS_LIMIT items}; no stage imported)"
elif [[ "$REPROJECT" == import ]]; then
  echo "Importing ${stages[*]} into $ORG/$SITE at ${SHA:0:12} (gates $GATES, publish ${PUBLISH:-false}, concurrency ${CONCURRENCY:-settings})"
elif [[ "$REPROJECT" == extras-* ]]; then
  echo "Re-projecting the live problems' level and extras of $ORG at ${SHA:0:12} (${REPROJECT}; no stage imported)"
else
  echo "Re-projecting the live rows of $ORG at ${SHA:0:12} (${REPROJECT}; no stage imported)"
fi
# An import takes hours (S2 alone, over 3 one at a time): keep the quiet connection alive. A machine that does not
# answer is asked again, up to ten times half a minute each: only the connecting is tried again, never the import
# (25 December 2026: one unanswered connection ended a run in its third minute, and nothing imported until it was seen).
printf '%s\n' "$FETCH_TOKEN" | ssh -i ~/.ssh/id_deploy -o BatchMode=yes -o ConnectTimeout=30 -o ConnectionAttempts=10 -o ServerAliveInterval=60 "$VM_USER@$VM_HOST" "$remote"
