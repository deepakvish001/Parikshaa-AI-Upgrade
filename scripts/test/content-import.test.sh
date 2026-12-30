#!/usr/bin/env bash
# scripts/content-import.sh (GitHub's runner) and scripts/content-import-vm.sh
# (the API's machine), against a fake ssh, git, sudo and docker: what reaches
# the machine, what runs there, and what is refused before anything does.
# The fake ssh runs the command it is given in bash, with ~/parikshaa this
# repository, so both scripts run as they would; nothing is installed, built
# or contacted. Each check is a condition in single quotes, evaluated by
# `check`: the variables it names are read there, not where it is written.
# shellcheck disable=SC2016,SC2034
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
failures=0
pass() { printf 'ok   %s\n' "$1"; }
fail() { printf 'FAIL %s\n' "$1"; failures=$((failures + 1)); }
check() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

SHA=0123456789abcdef0123456789abcdef01234567
fake="$work/bin"
mkdir -p "$fake" "$work/home"
ln -s "$REPO" "$work/home/parikshaa"
# What the machine's scripts see as the repository: ~/parikshaa.
VM="$work/home/parikshaa"

# ssh: keeps its arguments and its input, then runs the command (its last argument) with that input.
cat >"$fake/ssh" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$@" >"$WORK/ssh.args"
cat >"$WORK/ssh.stdin"
bash -c "${!#}" <"$WORK/ssh.stdin"
EOF
# git: rev-parse answers FAKE_HEAD; every call is kept, and whether the fetch had its header in the environment.
cat >"$fake/git" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$*" >>"$WORK/git.log"
[[ "$*" != *fetch* ]] || { [[ "${GIT_CONFIG_VALUE_0:-}" == "AUTHORIZATION: basic "* ]] && echo header >>"$WORK/git.env"; }
[[ "$*" != *"rev-parse HEAD"* ]] || echo "$FAKE_HEAD"
EOF
cat >"$fake/sudo" <<'EOF'
#!/usr/bin/env bash
exec "$@"
EOF
# docker: every call kept; `run` exits FAKE_RUN_EXIT. The running API: `ps` names a container unless FAKE_API_DOWN,
# and `exec` runs its command (node -e …, its last three arguments) in FAKE_API, the files of the running API's image.
cat >"$fake/docker" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$*" >>"$WORK/docker.log"
# What an earlier run left (FAKE_LEFT names the container's program), beside another one-off command of the API's image.
[[ "$*" != "ps --quiet --no-trunc "* ]] || { [[ -z "${FAKE_LEFT:-}" ]] || printf '%s\n' leftbehind0000 othercommand00; exit 0; }
[[ "$1" != inspect ]] || { [[ "${@: -1}" == leftbehind0000 ]] && echo "node packages/api/dist/$FAKE_LEFT --org x since now" || echo "node packages/api/dist/learner-email-cli.js since now"; exit 0; }
[[ " $* " != *" ps "* ]] || { [[ -n "${FAKE_API_DOWN:-}" ]] || echo 3f2a1b9c0d4e; exit 0; }
[[ " $* " != *" exec "* ]] || { cd "$FAKE_API" && exec "${@: -3}"; }
[[ " $* " != *" run "* ]] || exit "${FAKE_RUN_EXIT:-0}"
EOF
chmod +x "$fake"/*

# The running API's files, as its image has them (packages/api/dist). This commit's: tsc keeps the names, so the
# sources stand for the built files. One from plan 142o, before 142p: it reads a lesson's stored hands-on tests, and
# publishes a dry run as a table and code with its `// viz:` markers. One from after PR #130 and before plan 142o:
# it reads tests kept in storage, and a lesson's hands-on tests only inline (its lesson() reads h.tests). One from
# before PR #130: neither.
api_now="$work/api-now" api_0154="$work/api-0154" api_142p="$work/api-142p" api_142o="$work/api-142o" api_130="$work/api-130" api_old="$work/api-old"
for dir in "$api_now" "$api_0154" "$api_142p" "$api_142o" "$api_130" "$api_old"; do mkdir -p "$dir/packages/api/dist"; done
cp "$REPO/packages/api/src/test-sets.ts" "$api_now/packages/api/dist/test-sets.js"
cp "$REPO/packages/api/src/content-publish.ts" "$api_now/packages/api/dist/content-publish.js"
cp "$REPO/packages/api/src/learn-projects.ts" "$api_now/packages/api/dist/learn-projects.js"
cp "$REPO/packages/api/src/learn-labs.ts" "$api_now/packages/api/dist/learn-labs.js"
# One from before Projects (migration 0155): all the rest, and no learn-projects.js.
cp "$api_now"/packages/api/dist/{test-sets,content-publish}.js "$api_0154/packages/api/dist/"
# One from plan 142p, before plan H3: it publishes no texts in another language (no overlaysOf).
cp "$REPO/packages/api/src/test-sets.ts" "$api_142p/packages/api/dist/test-sets.js"
grep -v overlaysOf "$REPO/packages/api/src/content-publish.ts" >"$api_142p/packages/api/dist/content-publish.js"
cp "$REPO/packages/api/src/test-sets.ts" "$api_142o/packages/api/dist/test-sets.js"
grep -v stripVizMarkers "$REPO/packages/api/src/content-publish.ts" >"$api_142o/packages/api/dist/content-publish.js"
cp "$REPO/packages/api/src/test-sets.ts" "$api_130/packages/api/dist/test-sets.js"
before_142o='tests: h.tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: t.hidden, weight: t.weight ?? 1 })),'
printf '%s\n' "$before_142o" >"$api_130/packages/api/dist/content-publish.js"
printf '%s\n' "$before_142o" >"$api_old/packages/api/dist/content-publish.js"

printf "DATABASE_URL='postgresql://app:pw@db.example.in:6543/postgres'\nRUNNER_TOKEN='x'\n" >"$work/split.env"
printf "DATABASE_URL=''\n" >"$work/one.env"

# One run of the workflow's step: the settings as the workflow gives them, then whatever the call adds.
import() {
  rm -f "$work"/ssh.* "$work"/git.* "$work"/docker.log
  env -i PATH="$fake:$PATH" HOME="$work/home" WORK="$work" FAKE_HEAD="$SHA" FAKE_API="$api_now" ENV_FILE="$work/split.env" \
    SHA="$SHA" FETCH_TOKEN=tok-123 STAGES="S0 S1" PUBLISH=true GATES=produce ORG=parikshaa SITE=demo \
    VM_SSH_KEY=key-abc VM_HOST=api.staging.example.in VM_USER=ubuntu VM_KNOWN_HOSTS='api.staging.example.in ssh-ed25519 AAAA' \
    "$@" "$REPO/scripts/content-import.sh" >"$work/out.log" 2>&1
}

# --- the import, as the workflow runs it ---------------------------------------
import
check "it succeeds when the CLI does" '[[ $? == 0 ]]'
check "the token goes over SSH's input" '[[ "$(cat "$work/ssh.stdin")" == tok-123 ]]'
check "and never on a command line" '! grep -q tok-123 "$work/ssh.args" "$work/git.log"'
check "git fetch gets it in its environment" '[[ -s "$work/git.env" ]]'
check "the machine checks the commit out" 'grep -qx "checkout --quiet --detach $SHA" "$work/git.log"'
check "the key is kept for the job's user alone" '[[ "$(stat -c %a "$work/home/.ssh/id_deploy")" == 600 ]]'
check "the login is the environment's" 'grep -qx "ubuntu@api.staging.example.in" "$work/ssh.args"'
check "the image is built at the commit, with Supabase's compose file" \
  'grep -q "^compose --project-directory $VM --env-file $work/split.env -f $VM/docker-compose.yml -f $VM/deploy/vm/external-db.yml build --quiet api$" "$work/docker.log"'
run_line="$(grep " run " "$work/docker.log" || true)"
check "the CLI runs in a one-off API container, the content read-only" '[[ "$run_line" == *"run --rm --no-deps -T -v $VM/content/launch:/content:ro -e IMPORT_COMMIT=$SHA api node packages/api/dist/content-import-cli.js"* ]]'
check "with the inputs, each stage a folder of content/launch" '[[ "$run_line" == *"--org parikshaa --site demo --gates produce --publish /content/S0 /content/S1" ]]'
check "a machine that does not answer is asked again" 'grep -qx "ConnectionAttempts=10" "$work/ssh.args" && grep -qx "ConnectTimeout=30" "$work/ssh.args"'
check "the machine is asked for the import itself" 'grep -q -- "--publish --reproject .import. S0 S1 " "$work/ssh.args"'
check "the build comes before the run" '[[ "$(grep -n " build " "$work/docker.log" | cut -d: -f1)" -lt "$(grep -n " run " "$work/docker.log" | cut -d: -f1)" ]]'
check "before both, the running API is asked whether it reads stored tests, a lesson's stored hands-on tests, and writes the import's text" \
  'grep -q " ps -q --status running api$" "$work/docker.log" &&
   grep -q " exec -T api node -e .*packages/api/dist/test-sets.js.*packages/api/dist/content-publish.js.*storeHandsOn.*stripVizMarkers" "$work/docker.log" &&
   [[ "$(grep -n " exec " "$work/docker.log" | cut -d: -f1)" -lt "$(grep -n " build " "$work/docker.log" | cut -d: -f1)" ]]'
check "without a concurrency, the machine's own: no --concurrency, no IMPORT_CONCURRENCY" \
  '! grep -q -- --concurrency "$work/ssh.args" && [[ "$run_line" != *IMPORT_CONCURRENCY* ]]'

import PUBLISH=false GATES=full ENV_FILE="$work/one.env"
run_line="$(grep " run " "$work/docker.log" || true)"
check "without publish, full gates" '[[ "$run_line" == *"--gates full /content/S0 /content/S1" && "$run_line" != *--publish* ]]'
check "with the database on the machine, only docker-compose.yml" '! grep -q external-db.yml "$work/docker.log"'

check "with nothing left by an earlier run, nothing is removed" '! grep -q "^rm " "$work/docker.log"'

# --- every folder of content the repository has ------------------------------------
folders="$(cd "$REPO/content/launch" && for m in */manifest.json; do printf '%s ' "${m%%/*}"; done)"
import STAGES="$folders" ENV_FILE="$work/one.env"
check "every folder of content/launch reaches the CLI, the tracks and SQL too" \
  '[[ "$(grep " run " "$work/docker.log")" == *" --publish$(printf " /content/%s" $folders)" && "$folders" == *SQL* && "$folders" == *COMPANIES* ]]'

# --- Learn's projects, a bundle beside content/launch --------------------------------
import STAGES="S0 PROJECTS" ENV_FILE="$work/one.env"
run_line="$(grep " run " "$work/docker.log" || true)"
check "PROJECTS is content/projects, read-only too, beside the stages" \
  '[[ "$run_line" == *" -v $VM/content/launch:/content:ro -v $VM/content/projects:/projects:ro -e IMPORT_COMMIT="* && "$run_line" == *" --publish /content/S0 /projects" ]]'
check "and the running API is asked whether it has projects" 'grep -q " exec -T api node -e .*packages/api/dist/learn-projects.js" "$work/docker.log"'
if import STAGES=PROJECTS FAKE_API="$api_0154"; then fail "an API without projects stops their import"; else
  check "an API without projects stops their import" 'grep -q "Deploy this commit first" "$work/out.log" && ! grep -qs " run " "$work/docker.log"'
  check "and no other stage's" 'import STAGES=S0 FAKE_API="$api_0154"'
fi

import STAGES="LABS" ENV_FILE="$work/one.env"
run_line="$(grep " run " "$work/docker.log" || true)"
check "LABS is content/labs, read-only too" '[[ "$run_line" == *" -v $VM/content/labs:/labs:ro -e IMPORT_COMMIT="* && "$run_line" == *" --publish /labs" ]]'
check "and the running API is asked whether it has labs" 'grep -q " exec -T api node -e .*packages/api/dist/learn-labs.js" "$work/docker.log"'

# --- every track of the curriculum, before its content is there -----------------------
# A repository whose content/launch has each folder language-tracks.json names (M0 to M14 of ML among them).
mkdir -p "$work/tracks/parikshaa/content/launch"
cp -R "$REPO/scripts" "$work/tracks/parikshaa/scripts"
tracks="$(node -e 'console.log(require(process.argv[1]).tracks.map((t) => t.folder).join(" "))' "$REPO/docs/content/curriculum/language-tracks.json")"
for t in $tracks; do
  mkdir -p "$work/tracks/parikshaa/content/launch/$t"
  echo '{}' >"$work/tracks/parikshaa/content/launch/$t/manifest.json"
done
import HOME="$work/tracks" STAGES="$tracks" ENV_FILE="$work/one.env" || true
check "every track of language-tracks.json is a stage it takes, M0 to M14 in order" \
  '[[ "$(grep " run " "$work/docker.log")" == *" --publish$(printf " /content/%s" $tracks)" && " $tracks " == *" M0 M1 M2 M3 M4 M5 M6 M7 M8 M9 M10 M11 M12 M13 M14 "* ]]'
for bad in M15 M00 M ML F14 D11 D00 D; do
  if import HOME="$work/tracks" STAGES="$bad" ENV_FILE="$work/one.env"; then fail "$bad is no stage"; else
    check "$bad is no stage" 'grep -q "a stage is S0, S1, .* M0 to M14 of Machine Learning.* not $bad$" "$work/out.log" && [[ ! -e "$work/docker.log" ]]'
  fi
done

# FDE Problems and LLD Problems by their stages, whether the curriculum's file has them yet or not.
families="$(printf 'F%s ' {0..13})$(printf 'D%s ' {0..10})$(printf 'H%s ' {0..10})"
for t in $families; do
  mkdir -p "$work/tracks/parikshaa/content/launch/$t"
  echo '{}' >"$work/tracks/parikshaa/content/launch/$t/manifest.json"
done
import HOME="$work/tracks" STAGES="$families" ENV_FILE="$work/one.env" || true
check "F0 to F13 of FDE Problems, D0 to D10 of LLD Problems and H0 to H10 of HLD Problems are stages it takes, in order" \
  '[[ "$(grep " run " "$work/docker.log")" == *" --publish$(printf " /content/%s" $families)" ]]'

# --- what a cut-off run left working on the machine --------------------------------
for left in content-import-cli.js content-reproject-cli.js content-visuals-cli.js; do
  import FAKE_LEFT="$left" ENV_FILE="$work/one.env"
  check "a container an earlier run left ($left) is removed before this one runs, and no other" \
    '[[ "$(grep "^rm " "$work/docker.log")" == "rm --force leftbehind0000" ]] &&
     [[ "$(grep -n "^rm " "$work/docker.log" | cut -d: -f1)" -lt "$(grep -n " run " "$work/docker.log" | cut -d: -f1)" ]]'
done

# --- concurrency: the workflow's input, to the CLI's IMPORT_CONCURRENCY ----------
import CONCURRENCY=settings
run_line="$(grep " run " "$work/docker.log" || true)"
check "settings is the machine's own too" '[[ -n "$run_line" && "$run_line" != *IMPORT_CONCURRENCY* ]] && ! grep -q -- --concurrency "$work/ssh.args"'
for n in 1 2 3 4; do
  import CONCURRENCY="$n"
  run_line="$(grep " run " "$work/docker.log" || true)"
  check "concurrency $n reaches the machine as --concurrency $n" 'grep -q -- "--gates .produce. --concurrency $n --publish" "$work/ssh.args"'
  check "and the one-off container as IMPORT_CONCURRENCY=$n, the rest as before" \
    '[[ "$run_line" == *"-e IMPORT_COMMIT=$SHA -e IMPORT_CONCURRENCY=$n api node packages/api/dist/content-import-cli.js --org parikshaa --site demo --gates produce --publish /content/S0 /content/S1" ]]'
done
check "the log says how many at once" 'grep -q "concurrency 4)" "$work/out.log" && grep -q "4 at once" "$work/out.log"'

# The machine's script checks it again, for a run by hand.
vm() {
  rm -f "$work/docker.log"
  env -i PATH="$fake:$PATH" WORK="$work" FAKE_HEAD="$SHA" FAKE_API="$api_now" ENV_FILE="$work/one.env" \
    "$REPO/scripts/content-import-vm.sh" --sha "$SHA" --org parikshaa --site demo --gates produce "$@" S0 >"$work/out.log" 2>&1
}
if vm --concurrency 2; then
  check "the machine's script takes --concurrency 2" 'grep -q " run .*-e IMPORT_CONCURRENCY=2 api node" "$work/docker.log"'
else fail "the machine's script takes --concurrency 2"; fi
for bad in 0 5 12 two '2;reboot' ''; do
  if vm --concurrency "$bad"; then fail "the machine's script refuses --concurrency '$bad'"; else
    check "the machine's script refuses --concurrency '$bad'" 'grep -q -- "--concurrency is 1 to 4" "$work/out.log" && [[ ! -e "$work/docker.log" ]]'
  fi
done

# --- a failed item fails the job -----------------------------------------------
if import FAKE_RUN_EXIT=1; then fail "an item that failed fails the job"; else pass "an item that failed fails the job"; fi

# --- refused before anything reaches the machine -------------------------------
refused() {
  local what="$1"
  shift
  if import "$@"; then fail "refused: $what"; else
    check "refused: $what" '[[ ! -e "$work/ssh.args" ]]'
  fi
}
refused "a stage with shell in it" STAGES='S0 S1;reboot'
refused "a stage with a path in it" STAGES='../../etc'
refused "no stage" STAGES=' '
refused "an organisation that is not a slug" ORG="parikshaa'; reboot; '"
refused "a site that is not a slug" SITE='Demo Site'
refused "gates other than produce or full" GATES=none
refused "publish other than true or false" PUBLISH=yes
refused "a concurrency over 4" CONCURRENCY=5
refused "a concurrency of 0" CONCURRENCY=0
refused "a concurrency that is not a number" CONCURRENCY=two
refused "a concurrency with shell in it" CONCURRENCY='2 --publish; reboot'
check "and says what it takes" 'grep -q "concurrency must be settings or 1 to 4" "$work/out.log"'
refused "a reproject other than import, dry-run, only, extras-dry-run or extras-only" REPROJECT='only; reboot'
check "and says what it takes" 'grep -q "reproject must be import, dry-run, only, extras-dry-run or extras-only" "$work/out.log"'
refused "an extras reproject with shell in it" REPROJECT='extras-only; reboot'
refused "a short commit" SHA=0123abc
refused "a missing secret" VM_SSH_KEY=
check "and says which" 'grep -q "Not imported: set VM_SSH_KEY" "$work/out.log"'

# --- refused on the machine ------------------------------------------------------
if import FAKE_HEAD=fedcba9876543210fedcba9876543210fedcba98; then fail "a checkout at another commit is refused"; else
  check "a checkout at another commit is refused" 'grep -q "is at fedcba98" "$work/out.log" && ! grep -qs " run " "$work/docker.log"'
fi
if import STAGES="S0 S99"; then fail "a stage the commit does not have is refused"; else
  check "a stage the commit does not have is refused" 'grep -q "content/launch/S99 has no manifest.json" "$work/out.log" && [[ ! -e "$work/docker.log" ]]'
fi

# The running API must read what the import writes: a deploy that stopped, or a rollback, leaves an older one.
if import FAKE_API="$api_old"; then fail "an API that cannot read stored tests stops the import"; else
  check "an API that cannot read stored tests stops the import" \
    'grep -q "the running API is older than this import" "$work/out.log" && grep -q "Deploy this commit first" "$work/out.log" && ! grep -qs " build \| run " "$work/docker.log"'
fi
# Plan 142o: the import's check and its move write lesson drafts whose hands-on tests are a stored set's reference.
# An API from before reads every task's tests: publishing such a draft from the console would fail on it.
if import FAKE_API="$api_130"; then fail "an API that reads stored tests but not a lesson's stored hands-on tests stops the import"; else
  check "an API that reads stored tests but not a lesson's stored hands-on tests stops the import" \
    'grep -q "the running API is older than this import" "$work/out.log" && grep -q "storeHandsOn" "$work/out.log" &&
     grep -q "Deploy this commit first" "$work/out.log" && ! grep -qs " build \| run " "$work/docker.log"'
fi
# Plan 142p: the import writes the live rows' text again as publishing writes it now. An API from before writes the
# earlier text at its next publish, and its language rule compares a lesson's new version with a body written here.
if import FAKE_API="$api_142o"; then fail "an API that publishes the earlier text (before plan 142p) stops the import"; else
  check "an API that publishes the earlier text (before plan 142p) stops the import" \
    'grep -q "the running API is older than this import" "$work/out.log" && grep -q "stripVizMarkers" "$work/out.log" &&
     grep -q "Deploy this commit first" "$work/out.log" && ! grep -qs " build \| run " "$work/docker.log"'
fi
# Plan 142r, lane 1A, H3: the import writes the loop's state, tables, callouts and every row's Hinglish. An API from
# before writes the earlier text and no Hinglish at its next publish.
if import FAKE_API="$api_142p"; then fail "an API that publishes no Hinglish (before plan H3) stops the import"; else
  check "an API that publishes no Hinglish (before plan H3) stops the import" \
    'grep -q "the running API is older than this import" "$work/out.log" && grep -q "overlaysOf" "$work/out.log" && ! grep -qs " build \| run " "$work/docker.log"'
fi

# --- re-projecting the live rows alone: a dry run, or the write -------------------
import REPROJECT=dry-run FAKE_API="$api_old"
check "a re-projection's dry run succeeds when the CLI does, whatever API runs" '[[ $? == 0 ]]'
run_line="$(grep " run " "$work/docker.log" || true)"
check "it reaches the machine as --reproject dry-run" 'grep -q -- "--reproject .dry-run. S0 S1 " "$work/ssh.args"'
check "the running API is not asked: a dry run changes nothing" '! grep -q " exec \| ps " "$work/docker.log"'
check "the image is built, then only the re-projection runs, without --write and without the content" \
  '[[ "$run_line" == *"run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org parikshaa" ]] && ! grep -q content-import-cli "$work/docker.log" && grep -q " build --quiet api$" "$work/docker.log"'
check "the log says no stage is imported" 'grep -q "no stage imported" "$work/out.log"'
import REPROJECT=only
run_line="$(grep " run " "$work/docker.log" || true)"
check "only: the re-projection's write, no stage" '[[ "$run_line" == *"api node packages/api/dist/content-reproject-cli.js --org parikshaa --write" ]] && ! grep -q content-import-cli "$work/docker.log"'
check "after the running API is asked, as for an import" 'grep -q " exec -T api node -e .*overlaysOf" "$work/docker.log"'
if import REPROJECT=only FAKE_API="$api_142p"; then fail "only: an API from before plan H3 stops it"; else
  check "only: an API from before plan H3 stops it" 'grep -q "the running API is older than this import" "$work/out.log" && ! grep -qs " run " "$work/docker.log"'
fi
if import REPROJECT=dry-run FAKE_RUN_EXIT=1; then fail "a re-projection that fails fails the job"; else pass "a re-projection that fails fails the job"; fi
if vm --reproject bogus; then fail "the machine's script refuses --reproject bogus"; else
  check "the machine's script refuses --reproject bogus" 'grep -q -- "--reproject is import, dry-run, only, extras-dry-run or extras-only" "$work/out.log" && [[ ! -e "$work/docker.log" ]]'
fi

# --- the live problems' level and extras alone (TP1 lane L4a, migration 0100) ----
import REPROJECT=extras-dry-run FAKE_API="$api_old"
check "an extras dry run succeeds when the CLI does, whatever API runs" '[[ $? == 0 ]]'
run_line="$(grep " run " "$work/docker.log" || true)"
check "it reaches the machine as --reproject extras-dry-run" 'grep -q -- "--reproject .extras-dry-run. S0 S1 " "$work/ssh.args"'
check "the running API is not asked for an extras dry run" '! grep -q " exec \| ps " "$work/docker.log"'
check "only the re-projection runs, with --extras and without --write" \
  '[[ "$run_line" == *"api node packages/api/dist/content-reproject-cli.js --org parikshaa --extras" ]] && ! grep -q content-import-cli "$work/docker.log"'
check "the log says level and extras, no stage imported" 'grep -q "level and extras" "$work/out.log" && grep -q "no stage imported" "$work/out.log"'
import REPROJECT=extras-only
run_line="$(grep " run " "$work/docker.log" || true)"
check "extras-only: the extras' write, no stage" '[[ "$run_line" == *"api node packages/api/dist/content-reproject-cli.js --org parikshaa --extras --write" ]] && ! grep -q content-import-cli "$work/docker.log"'
check "after the running API is asked for extrasOf too" 'grep -q " exec -T api node -e .*extrasOf" "$work/docker.log"'
api_noextras="$work/api-noextras"
mkdir -p "$api_noextras/packages/api/dist"
cp "$REPO/packages/api/src/test-sets.ts" "$api_noextras/packages/api/dist/test-sets.js"
grep -v extrasOf "$REPO/packages/api/src/content-publish.ts" >"$api_noextras/packages/api/dist/content-publish.js"
if import REPROJECT=extras-only FAKE_API="$api_noextras"; then fail "extras-only: an API from before TP1 L4a stops it"; else
  check "extras-only: an API from before TP1 L4a stops it" 'grep -q "the running API is older than this import" "$work/out.log" && ! grep -qs " run " "$work/docker.log"'
fi
import REPROJECT=only FAKE_API="$api_noextras"
check "the text's re-projection does not ask for extrasOf" '[[ $? == 0 ]]'
if vm --reproject extras-only --visuals write; then fail "the machine's script keeps extras and visuals apart"; else pass "the machine's script keeps extras and visuals apart"; fi

if import FAKE_API_DOWN=1; then fail "an API that is not running stops the import"; else
  check "an API that is not running stops the import" 'grep -q "the API is not running on this machine" "$work/out.log" && ! grep -qs " exec \| build \| run " "$work/docker.log"'
fi

# --- the first job: no deploy of the machine running or waiting -----------------
# gh: keeps its arguments, answers FAKE_RUNS (deploy-api.yml's runs, as GitHub's API gives them) through its --jq
# filter with jq, and exits FAKE_GH_EXIT.
cat >"$fake/gh" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$@" >>"$WORK/gh.args"
[[ "${FAKE_GH_EXIT:-0}" == 0 ]] || exit "$FAKE_GH_EXIT"
filter=""
answer="$FAKE_RUNS"
while (($# > 0)); do
  [[ "$1" != */staging-acceptance.yml/* ]] || answer="${FAKE_PASSED:-}"
  if [[ "$1" == --jq ]]; then filter="$2"; shift 2; else shift; fi
done
printf '%s' "$answer" | jq -r "$filter"
EOF
chmod +x "$fake/gh"
runs() { printf '{"total_count":%d,"workflow_runs":[%s]}' "$#" "$(printf '{"status":"%s"},' "$@" | sed 's/,$//')"; }
precheck() {
  rm -f "$work/gh.args"
  env -i PATH="$fake:$PATH" WORK="$work" GH_TOKEN=gh-token REPO=parikshaa/parikshaa-ai FAKE_RUNS="$(runs completed completed)" \
    "$@" "$REPO/scripts/content-import-precheck.sh" >"$work/out.log" 2>&1
}
if precheck; then
  check "the import goes ahead when every deploy has finished" 'grep -q "goes ahead" "$work/out.log"'
else fail "the import goes ahead when every deploy has finished"; fi
check "it reads deploy-api.yml's runs of this repository" 'grep -qx "repos/parikshaa/parikshaa-ai/actions/workflows/deploy-api.yml/runs?per_page=50" "$work/gh.args"'
for status in queued waiting pending in_progress requested; do
  if precheck FAKE_RUNS="$(runs "$status" completed)"; then fail "a deploy that is $status stops the import"; else
    check "a deploy that is $status stops the import" 'grep -q "a deploy of the API (deploy-api.yml) is running or waiting" "$work/out.log"'
  fi
done
if precheck FAKE_GH_EXIT=1; then fail "the runs that cannot be read stop the import"; else pass "the runs that cannot be read stop the import"; fi
# Production: typed twice, and only what passed on staging.
production() { precheck TARGET=production SHA="$SHA" ORG=parikshaa SITE=learn CONFIRM=parikshaa/learn FAKE_PASSED="$(runs completed)" "$@"; }
if production; then
  check "production: goes ahead when the commit passed staging's acceptance and the site was typed twice" \
    'grep -q "goes ahead" "$work/out.log" && grep -qxF "repos/parikshaa/parikshaa-ai/actions/workflows/staging-acceptance.yml/runs?head_sha=$SHA&status=success&per_page=1" "$work/gh.args"'
else fail "production: goes ahead when the commit passed staging's acceptance and the site was typed twice"; fi
if production FAKE_PASSED='{"workflow_runs":[]}'; then fail "production: a commit staging has not passed is refused"; else
  check "production: a commit staging has not passed is refused" 'grep -q "has not passed Staging acceptance" "$work/out.log"'
fi
for confirm in "" learn parikshaa/demo; do
  if production CONFIRM="$confirm"; then fail "production: confirm '$confirm' is refused"; else
    check "production: confirm '$confirm' is refused before anything is asked" 'grep -q "this is production" "$work/out.log" && [[ ! -e "$work/gh.args" ]]'
  fi
done
if production FAKE_RUNS="$(runs in_progress)"; then fail "production: a running deploy stops it as well"; else pass "production: a running deploy stops it as well"; fi
if precheck TARGET=elsewhere; then fail "a target that is neither is refused"; else pass "a target that is neither is refused"; fi
if precheck REPO='x; reboot'; then fail "a repository that is not owner/name is refused"; else
  check "a repository that is not owner/name is refused" '[[ ! -e "$work/gh.args" ]]'
fi

if ((failures > 0)); then
  printf '\n%d failed\n' "$failures"
  exit 1
fi
printf '\nall passed\n'
