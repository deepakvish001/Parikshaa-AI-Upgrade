#!/usr/bin/env bash
# scripts/web-judge-vm.sh against a fake Docker, a fake setup and a machine of the test's own size: what it refuses,
# that a dry run changes nothing, and that "up" is said only of a judge the API reaches.
# Each check is a condition in single quotes, evaluated by `check`: the variables it names are read there.
# shellcheck disable=SC2016,SC2034
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
failures=0
pass() { printf 'ok   %s\n' "$1"; }
fail() { printf 'FAIL %s\n%s\n' "$1" "$out"; failures=$((failures + 1)); }
check() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

mkdir -p "$work/bin"
# running: a file that says the container runs; healthy: one that says it answers.
cat >"$work/bin/docker" <<'EOF'
#!/usr/bin/env bash
case " $* " in
  *" ps "*) [[ ! -e "$WORK/running" ]] || echo c1 ;;
  *" exec "*h.servers*) [[ -e "$WORK/serving" ]] ;;
  *" exec "*) [[ -e "$WORK/healthy" ]] ;;
  *" logs "*) echo "browser self-test passed: a page was opened, clicked and read in 2100 ms" ;;
  *" stats "*) echo "  parikshaa-runner-1: 3.00% CPU, 210MiB / 4GiB" ;;
esac
EOF
cat >"$work/setup" <<'EOF'
#!/usr/bin/env bash
if [[ -n "${WEB_JUDGE_SERVERS:-}" ]]; then
  echo "WEB_JUDGE_SERVERS=$WEB_JUDGE_SERVERS" >>"$WORK/setups"
  if [[ "$WEB_JUDGE_SERVERS" == on ]]; then [[ -e "$WORK/broken" ]] || touch "$WORK/serving"; else rm -f "$WORK/serving"; fi
  exit 0
fi
echo "WEB_JUDGE=$WEB_JUDGE" >>"$WORK/setups"
if [[ "$WEB_JUDGE" == on ]]; then
  [[ -e "$WORK/broken" ]] || touch "$WORK/running" "$WORK/healthy"
else
  rm -f "$WORK/running" "$WORK/healthy"
fi
EOF
chmod +x "$work/bin/docker" "$work/setup"
memory() { printf 'MemTotal:        8130000 kB\nMemAvailable:    %s kB\n' "$1" >"$work/meminfo"; }
address() { printf "PUBLIC_URL='%s'\nWEB_JUDGE='%s'\nRUNNER_TOKEN='never-print-this-token'\nDATABASE_URL='postgresql://u:never-print-this-password@db'\n" "$1" "${2:-}" >"$work/env"; [[ -z "${3:-}" ]] || printf "WEB_JUDGE_SERVERS='%s'\n" "$3" >>"$work/env"; }
disk() { printf '#!/usr/bin/env bash\necho "Filesystem 1048576-blocks Used Available Capacity Mounted"\necho "/dev/sda1 100000 1 %s 1%% /"\n' "$1" >"$work/bin/df"; chmod +x "$work/bin/df"; }
judge() {
  code=0
  out="$(env -i PATH="$work/bin:$PATH" WORK="$work" ENV_FILE="$work/env" SETUP="$work/setup" MEMINFO="$work/meminfo" "$REPO/scripts/web-judge-vm.sh" "$@" 2>&1)" || code=$?
}
clean() { rm -f "$work"/{running,healthy,serving,broken,setups}; memory 5000000; disk 40000; address https://staging.example.in; }

clean
judge on --dry-run
check "on, dry run: says what it would do and changes nothing" '[[ $code == 0 && "$out" == *"DRY RUN: would run setup-server.sh with WEB_JUDGE=on"* && ! -e "$work/setups" ]]'
check "on, dry run: says the memory there is" '[[ "$out" == *"4882 MB free of 7939 MB"* ]]'
judge on --confirm
check "on: the setup runs once with WEB_JUDGE=on, and up is said" '[[ $code == 0 && "$(cat "$work/setups")" == "WEB_JUDGE=on" && "$out" == *"The web judge is up"* ]]'
memory 300000
judge on --dry-run
check "on again: one that runs already needs no new room" '[[ $code == 0 ]]'
judge status
check "status: up, its self-test, memory, CPUs and what each container uses" '[[ $code == 0 && "$out" == *"up, and the API reaches it"* && "$out" == *"self-test passed"* && "$out" == *"MB free of"* && "$out" == *"CPUs: "* && "$out" == *"parikshaa-runner-1"* ]]'
check "status: nothing of the settings file but the switch" '[[ "$out" != *never-print* ]]'
rm "$work/healthy"
judge status
check "status: a judge the API cannot reach is not called up" '[[ $code == 0 && "$out" == *"the API gets no answer"* ]]'
judge off --dry-run
check "off, dry run: changes nothing" '[[ $code == 0 && -e "$work/running" && "$(wc -l <"$work/setups")" == 1 ]]'
judge off --confirm
check "off: the container goes" '[[ $code == 0 && ! -e "$work/running" && "$(tail -n 1 "$work/setups")" == "WEB_JUDGE=off" ]]'
judge status
check "status: off, not running" '[[ $code == 0 && "$out" == *"WEB_JUDGE=off"* && "$out" == *"not running"* ]]'

clean
for mode in --dry-run --confirm; do
  judge servers-on "$mode"
  check "servers-on $mode: refused while the web judge is off, nothing run" '[[ $code == 1 && "$out" == *"The web judge is off"*"Nothing was changed"* && ! -e "$work/setups" ]]'
done
address https://staging.example.in on
touch "$work/running" "$work/healthy"
judge servers-on --dry-run
check "servers-on, dry run: says what it would do and changes nothing" '[[ $code == 0 && "$out" == *"DRY RUN: would run setup-server.sh with WEB_JUDGE_SERVERS=on"* && ! -e "$work/setups" ]]'
judge servers-on --confirm
check "servers-on: the setup runs once, and on is said since the judge says so" '[[ $code == 0 && "$(cat "$work/setups")" == "WEB_JUDGE_SERVERS=on" && "$out" == *"servers are on: the judge has tried one, and one with a database"* ]]'
address https://staging.example.in on on
judge status
check "status: servers on, both settings, and nothing else of the file" '[[ $code == 0 && "$out" == *"WEB_JUDGE=on, WEB_JUDGE_SERVERS=on"* && "$out" == *"servers: on; the judge has tried one"* && "$out" != *never-print* ]]'
rm "$work/serving"
judge status
check "status: a setting that is on is not called on while the judge does not say so" '[[ $code == 0 && "$out" == *"servers: off, though the setting is on"* ]]'
touch "$work/serving"
judge servers-off --dry-run
check "servers-off, dry run: changes nothing" '[[ $code == 0 && -e "$work/serving" && "$(wc -l <"$work/setups")" == 1 ]]'
judge servers-off --confirm
check "servers-off: servers go, the web judge stays" '[[ $code == 0 && ! -e "$work/serving" && -e "$work/healthy" && "$(tail -n 1 "$work/setups")" == "WEB_JUDGE_SERVERS=off" ]]'
address https://staging.example.in on
memory 900000
judge servers-on --confirm
check "servers-on: refused without the memory" '[[ $code == 1 && "$out" == *"Not enough memory: 878 MB"* && "$(wc -l <"$work/setups")" == 2 ]]'
memory 5000000
touch "$work/broken"
judge servers-on --confirm
check "servers-on: a judge that does not say it runs them fails, with the way back" '[[ $code == 1 && "$out" == *"does not run servers"*"web-judge-servers-off"* ]]'
clean
address https://staging.example.in "" on
memory 1900000
judge on --dry-run
check "on, with servers set: needs the room for both" '[[ $code == 1 && "$out" == *"the web judge needs 2048 MB"* ]]'

clean
memory 1000000
for mode in --dry-run --confirm; do
  judge on "$mode"
  check "on $mode: refused without the memory, nothing run" '[[ $code == 1 && "$out" == *"Not enough memory: 976 MB"* && ! -e "$work/setups" ]]'
done
clean
disk 1000
judge on --confirm
check "on: refused without the disk" '[[ $code == 1 && "$out" == *"Not enough disk"* && ! -e "$work/setups" ]]'

clean
touch "$work/broken"
judge on --confirm
check "on: a judge that does not come up fails, with its log and the way back" '[[ $code == 1 && "$out" == *"did not come up"* && "$out" == *"web-judge-off"* ]]'

clean
address https://www.parikshaa.example
judge on --confirm --production
check "production, said: the setup runs there" '[[ $code == 0 && "$(cat "$work/setups")" == "WEB_JUDGE=on" ]]'
judge status --production
check "production, said: its status" '[[ $code == 0 && "$out" == *"up, and the API reaches it"* ]]'
clean
judge on --confirm --production
check "production, said on staging's machine: refused" '[[ $code == 1 && "$out" == *"not production"* && ! -e "$work/setups" ]]'

for url in https://parikshaa.org https://notstaging.example.in https://staging-old.example.in ""; do
  clean
  address "$url"
  for args in "on --confirm" "off --confirm" "servers-on --confirm" "status"; do
    # shellcheck disable=SC2086
    judge $args
    check "refused at '$url': $args" '[[ $code == 1 && "$out" == *"not staging"* && ! -e "$work/setups" ]]'
  done
done
clean
for args in "" "on" "off" "status --confirm" "on --force" "servers-on" "servers-off --force" "servers" "on --confirm more" "restart"; do
  # shellcheck disable=SC2086
  judge $args
  check "refused as it is written: '$args'" '[[ $code == 1 && "$out" == Usage* && ! -e "$work/setups" ]]'
done

if ((failures > 0)); then printf '%s failed\n' "$failures"; exit 1; fi
echo "all passed"
