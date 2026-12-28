#!/usr/bin/env bash
# Code Studio's web judge on staging's machine (docs/learn/WEB-STUDIO.md, "The web judge"): on, off, or how it stands.
# Run by the Staging admin workflow (web-judge-on, web-judge-off, web-judge-status) as root, from the repository's
# checkout there; nobody needs a shell on the machine.
#
#   sudo ./scripts/web-judge-vm.sh status
#   sudo ./scripts/web-judge-vm.sh on --dry-run     what it would do, and whether there is room; changes nothing
#   sudo ./scripts/web-judge-vm.sh on --confirm     setup-server.sh with WEB_JUDGE=on, which later deploys keep
#   sudo ./scripts/web-judge-vm.sh off --dry-run | --confirm
#
# Staging alone: it refuses a machine whose PUBLIC_URL is not a staging address. On is refused, in the dry run too,
# without room for it: MIN_FREE_MB of memory free now (its container may take 1 GB) and MIN_DISK_MB of disk (its image
# holds Chromium). It says up only when the judge answers its health check, which it does only after it has tried its
# sandbox and opened, clicked and read a page; else it fails and says how to go back.
#
# On and off run the whole setup, as a deploy does: the API restarts (it must learn the judge's address), which takes
# some seconds. The settings file is never printed.
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="${ENV_FILE:-/etc/parikshaa.env}"
# For scripts/test/web-judge.test.sh alone.
SETUP="${SETUP:-$REPO/scripts/setup-server.sh}"
MEMINFO="${MEMINFO:-/proc/meminfo}"
MIN_FREE_MB=1536
MIN_DISK_MB=4096

die() { printf '%s\n' "$*" >&2; exit 1; }
usage() { die "Usage: web-judge-vm.sh status | on --dry-run | on --confirm | off --dry-run | off --confirm"; }

command="${1:-}"
mode="${2:-}"
(($# <= 2)) || usage
case "$command" in
  status) [[ -z "$mode" ]] || usage ;;
  on | off) [[ "$mode" == --dry-run || "$mode" == --confirm ]] || usage ;;
  *) usage ;;
esac

[[ -r "$ENV_FILE" ]] || die "$ENV_FILE cannot be read: run as root on a machine that is set up."
setting() { sed -n "s/^$1=//p" "$ENV_FILE" | tail -n 1 | sed "s/^'\(.*\)'\$/\1/"; }

url="$(setting PUBLIC_URL)"
host="${url#https://}"
host="${host%%[/:]*}"
[[ "$url" == https://* && ".$host." == *.staging.* ]] || die "This machine's address (${url:-none set}) is not staging's: nothing was changed."

compose=(docker compose --project-directory "$REPO" --env-file "$ENV_FILE" --profile webjudge)
if grep -q "^DATABASE_URL='postgres" "$ENV_FILE"; then
  compose+=(-f "$REPO/docker-compose.yml" -f "$REPO/deploy/vm/external-db.yml")
fi

kb() { awk -v key="$1:" '$1 == key { print int($2 / 1024) }' "$MEMINFO"; }
free_mb="$(kb MemAvailable)"
total_mb="$(kb MemTotal)"
disk_mb="$(df -Pm "$REPO" | awk 'NR == 2 { print $4 }')"
[[ "$free_mb" =~ ^[0-9]+$ && "$total_mb" =~ ^[0-9]+$ && "$disk_mb" =~ ^[0-9]+$ ]] || die "Could not read this machine's memory or disk: nothing was changed."

set_to="$(setting WEB_JUDGE)"
set_to="${set_to:-off}"
running() { [[ -n "$("${compose[@]}" ps -q --status running webjudge 2>/dev/null)" ]]; }
# Asked from the API's container, with the address the API itself uses: up means a learner's Submit reaches it.
# shellcheck disable=SC2016
healthy() { "${compose[@]}" exec -T api node -e 'const u = process.env.WEB_RUNNER_URL; if (!u) process.exit(1); fetch(u + "/health").then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))' </dev/null >/dev/null 2>&1; }

machine() {
  echo "Memory: $free_mb MB free of $total_mb MB"
  echo "CPUs: $(nproc), load $(cut -d' ' -f1-3 /proc/loadavg) (1, 5 and 15 minutes)"
  echo "Disk: $disk_mb MB free"
}

if [[ "$command" == status ]]; then
  echo "Setting: WEB_JUDGE=$set_to"
  if running; then
    if healthy; then echo "Web judge: up, and the API reaches it"; else echo "Web judge: its container runs, but the API gets no answer from it"; fi
    "${compose[@]}" logs --no-log-prefix --tail 200 webjudge 2>&1 | grep -E 'self-test|listening' | tail -n 4 || echo "No self-test line in its last 200 log lines"
  else
    echo "Web judge: not running"
  fi
  machine
  echo "Now in use, by container:"
  docker stats --no-stream --format '  {{.Name}}: {{.CPUPerc}} CPU, {{.MemUsage}}' || echo "  could not be read"
  exit 0
fi

echo "Setting now: WEB_JUDGE=$set_to; container: $(if running; then echo running; else echo 'not running'; fi)"
machine
if [[ "$command" == on ]]; then
  # One already running has its memory: only a new one needs the room.
  if ! running; then
    ((free_mb >= MIN_FREE_MB)) || die "Not enough memory: $free_mb MB free, and the web judge needs $MIN_FREE_MB MB (1 GB of its own, and some to spare). Nothing was changed."
    ((disk_mb >= MIN_DISK_MB)) || die "Not enough disk: $disk_mb MB free, and its image needs $MIN_DISK_MB MB. Nothing was changed."
  fi
fi
if [[ "$mode" == --dry-run ]]; then
  echo "DRY RUN: would run setup-server.sh with WEB_JUDGE=$command (the API restarts for some seconds). Nothing was changed."
  exit 0
fi

WEB_JUDGE="$command" "$SETUP" </dev/null
if [[ "$command" == off ]]; then
  ! running || die "The setup ran, but the web judge's container is still there."
  echo "The web judge is off. Code Studio's Submit now says that it cannot judge; turn off Learn settings, Features, Web problems too if learners should not see them."
  exit 0
fi
if running && healthy; then
  echo "The web judge is up: it tried its sandbox and judged a page, and the API reaches it. Learners see web problems once Learn settings, Features, Web problems (Code Studio) is on."
else
  "${compose[@]}" logs --no-log-prefix --tail 30 webjudge >&2 || true
  die "The web judge did not come up (its log is above). The rest of the site is as it was. Turn it off again with web-judge-off."
fi
