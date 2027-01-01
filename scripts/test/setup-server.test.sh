#!/usr/bin/env bash
# scripts/setup-server.sh --config-only, in its two shapes (docs/STAGING.md):
# everything on one machine, and the API alone with the database on Supabase
# and the pages on Vercel. Writes into a temporary directory; installs nothing.
# Each check is a condition in single quotes, evaluated by `check`: the
# variables it names are read there, not where it is written.
# shellcheck disable=SC2016,SC2034,SC1091
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
failures=0
pass() { printf 'ok   %s\n' "$1"; }
fail() { printf 'FAIL %s\n' "$1"; failures=$((failures + 1)); }
check() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

setup() {
  # Every value from the environment: no questions.
  env -i PATH="$PATH" HOME="$work" ENV_FILE="$work/$1.env" CADDYFILE="$work/$1.Caddyfile" \
    ADMIN_EMAIL=ops@example.in ANTHROPIC_API_KEY=sk-test SMTP_URL=smtps://u:p@smtp.example.in EMAIL_FROM='Parikshaa <no-reply@example.in>' \
    SELF_SIGNUP=off "${@:2}" "$REPO/scripts/setup-server.sh" --config-only >"$work/$1.log" 2>&1
}
get() { sed -n "s/^$2='\(.*\)'\$/\1/p" "$work/$1.env"; }

# --- one machine, as for a college's own server -------------------------------
setup one DOMAIN=exam.college.in
check "one machine: links go to its own address" '[[ "$(get one PUBLIC_URL)" == https://exam.college.in ]]'
check "one machine: no database elsewhere, no edge secret" '[[ -z "$(get one DATABASE_URL)" && -z "$(get one PARIKSHAA_EDGE_SECRET)" ]]'
check "one machine: Caddy passes everything to the API" 'grep -q "reverse_proxy 127.0.0.1:3000" "$work/one.Caddyfile" && ! grep -q X-Parikshaa-Edge "$work/one.Caddyfile"'

# --- the API alone: Supabase and Vercel ---------------------------------------
db='postgresql://parikshaa_app.ref:secret@aws-0-ap-south-1.pooler.supabase.com:6543/postgres'
setup split DOMAIN=https://api.staging.example.in/ APP_DOMAIN=staging.example.in DATABASE_URL="$db" \
  SUPABASE_URL=https://ref.supabase.co SUPABASE_SECRET_KEY=sb_secret_test
edge="$(get split PARIKSHAA_EDGE_SECRET)"
check "split: links go to the pages on Vercel" '[[ "$(get split PUBLIC_URL)" == https://staging.example.in ]]'
check "split: the API is reached at its own name" '[[ "$(get split DOMAIN)" == api.staging.example.in ]]'
check "split: the database is Supabase's" '[[ "$(get split DATABASE_URL)" == "$db" ]]'
check "split: storage settings are kept" '[[ "$(get split SUPABASE_URL)" == https://ref.supabase.co && "$(get split SUPABASE_SECRET_KEY)" == sb_secret_test ]]'
check "split: an edge secret is made, 32 bytes of hex" '[[ "$edge" =~ ^[0-9a-f]{64}$ ]]'
check "split: Caddy answers only requests carrying it, and strips it" \
  'grep -q "@edge header X-Parikshaa-Edge \"$edge\"" "$work/split.Caddyfile" && grep -q "request_header -X-Parikshaa-Edge" "$work/split.Caddyfile" && grep -q " 403$" "$work/split.Caddyfile"'
check "split: the forwarded address is kept" 'grep -q "trusted_proxies static 0.0.0.0/0 ::/0" "$work/split.Caddyfile"'
check "split: no hop count until someone has looked at what reaches the API (STAGING-ACCEPTANCE.md §3)" '[[ -z "$(get split TRUST_PROXY_HOPS)" ]]'
check "one machine: Caddy alone in front, no hop count" '[[ -z "$(get one TRUST_PROXY_HOPS)" ]]'
check "split: the Caddyfile is not world-readable" '[[ "$(stat -c %a "$work/split.Caddyfile")" == 640 ]]'
check "split: the settings file is the owner's alone" '[[ "$(stat -c %a "$work/split.env")" == 600 ]]'

# A re-run keeps every secret, the edge secret too.
key="$(get split PARIKSHAA_DATA_KEY)"
setup split DOMAIN=api.staging.example.in
check "re-run: the edge secret and the data key stay" '[[ "$(get split PARIKSHAA_EDGE_SECRET)" == "$edge" && "$(get split PARIKSHAA_DATA_KEY)" == "$key" ]]'
check "re-run: Supabase and Vercel are remembered" '[[ "$(get split DATABASE_URL)" == "$db" && "$(get split APP_DOMAIN)" == staging.example.in ]]'

# --- the hop count: set by hand once, kept after --------------------------------
setup split DOMAIN=api.staging.example.in TRUST_PROXY_HOPS=2
check "hops: set by hand, the client is two hops back (Vercel, then Caddy)" '[[ "$(get split TRUST_PROXY_HOPS)" == 2 ]]'
setup split DOMAIN=api.staging.example.in
check "hops: kept on the next run (a deploy)" '[[ "$(get split TRUST_PROXY_HOPS)" == 2 ]]'
if setup badhops DOMAIN=exam.college.in TRUST_PROXY_HOPS='2; rm -rf /'; then fail "a hop count that is not 1 to 9 is refused"; else
  check "a hop count that is not 1 to 9 is refused" 'grep -q "TRUST_PROXY_HOPS should be how many proxies" "$work/badhops.log"'
fi

# --- the site at the address itself, and a copy kept out of search engines ------
check "one machine: neither is set unless asked for" '[[ -z "$(get one ROOT_SITE)" && -z "$(get one ROBOTS)" ]]'
setup split DOMAIN=api.staging.example.in ROOT_SITE=demo ROBOTS=noindex
setup split DOMAIN=api.staging.example.in
check "outside pages: set once, kept on the next run (a deploy)" '[[ "$(get split ROOT_SITE)" == demo && "$(get split ROBOTS)" == noindex ]]'
check "outside pages: the API's container is given both" 'grep -q "ROOT_SITE: \${ROOT_SITE:-}" "$REPO/docker-compose.yml" && grep -q "ROBOTS: \${ROBOTS:-}" "$REPO/docker-compose.yml"'
if setup badrobots DOMAIN=exam.college.in ROBOTS=nofollow; then fail "ROBOTS other than noindex is refused"; else
  check "ROBOTS other than noindex is refused" 'grep -q "ROBOTS is noindex or empty" "$work/badrobots.log"'
fi

# --- hiring's settings, handed over in a file by a deploy ----------------------
check "hiring: nothing is set unless asked for" '[[ -z "$(get one HIRE_GRIEVANCE_EMAIL)" && -z "$(get one LIVEKIT_URL)" ]]'
printf '%s\n' "HIRE_GRIEVANCE_NAME=Asha Rao" "HIRE_GRIEVANCE_EMAIL=asha@example.in" "HIRE_LEARN_SITE=demo" \
  "LIVEKIT_URL=wss://demo.livekit.cloud" "LIVEKIT_API_KEY=key" "LIVEKIT_API_SECRET=se=cret" \
  'SMTP_URL=smtps://asha%40example.in:p$ss@smtp.example.in:465' "EMAIL_FROM=Parikshaa <asha@example.in>" >"$work/given"
# As a deploy runs it: email is in the settings file already, and not in the environment, which would win.
setup split DOMAIN=api.staging.example.in SMTP_URL= EMAIL_FROM= SETTINGS_FILE="$work/given"
check "email's settings, handed over the same way, take the place of those that were there" \
  '[[ "$(get split SMTP_URL)" == "smtps://asha%40example.in:p\$ss@smtp.example.in:465" && "$(get split EMAIL_FROM)" == "Parikshaa <asha@example.in>" ]]'
setup split DOMAIN=api.staging.example.in
check "hiring: taken from the file, whole, and kept on the next run" \
  '[[ "$(get split HIRE_GRIEVANCE_NAME)" == "Asha Rao" && "$(get split HIRE_LEARN_SITE)" == demo && "$(get split LIVEKIT_API_SECRET)" == "se=cret" ]]'
check "hiring: every setting reaches the API's container" \
  'for n in HIRE_GRIEVANCE_NAME HIRE_GRIEVANCE_EMAIL HIRE_LEARN_SITE HIRE_AUTO_SCREEN OPERATOR_ALLOW_CIDRS LIVEKIT_URL LIVEKIT_API_KEY LIVEKIT_API_SECRET LIVE_RECORDING_S3_ENDPOINT LIVE_RECORDING_S3_REGION LIVE_RECORDING_S3_BUCKET LIVE_RECORDING_S3_ACCESS_KEY LIVE_RECORDING_S3_SECRET; do grep -q "      $n: \${$n:-}" "$REPO/docker-compose.yml" || exit 1; done'
before="$(sha256sum "$work/split.env")"
if setup split DOMAIN=api.staging.example.in LIVEKIT_URL='wss://demo.livekit.cloud/x'; then fail "an address with more after it is refused"; else
  check "an address with more after it is refused, and the settings stay as they were" 'grep -q "LIVEKIT_URL should be" "$work/split.log" && [[ "$(sha256sum "$work/split.env")" == "$before" ]]'
fi
if setup half DOMAIN=exam.college.in LIVEKIT_URL=wss://demo.livekit.cloud; then fail "half of live video is refused"; else
  check "half of live video is refused" 'grep -q "Live video needs all of these" "$work/half.log"'
fi

# --- alerts, and the hidden tests' second copy ---------------------------------
setup split DOMAIN=api.staging.example.in OPS_ALERT_EMAIL=ops@example.in TESTS_COPY_S3_ENDPOINT=https://a.r2.cloudflarestorage.com \
  TESTS_COPY_S3_REGION=auto TESTS_COPY_S3_BUCKET=copies TESTS_COPY_S3_ACCESS_KEY=key TESTS_COPY_S3_SECRET=s/e+c
setup split DOMAIN=api.staging.example.in
check "alerts and the copy: set once, kept on the next run (a deploy)" '[[ "$(get split OPS_ALERT_EMAIL)" == ops@example.in && "$(get split TESTS_COPY_S3_SECRET)" == s/e+c && -z "$(get one TESTS_COPY_S3_BUCKET)" ]]'
check "alerts and the copy: every setting reaches the API's container" \
  'for n in OPS_ALERTS OPS_ALERT_EMAIL OPS_WATCH_SITE SENTRY_DSN TESTS_COPY_S3_ENDPOINT TESTS_COPY_S3_REGION TESTS_COPY_S3_BUCKET TESTS_COPY_S3_ACCESS_KEY TESTS_COPY_S3_SECRET; do grep -q "      $n: \${$n:-}" "$REPO/docker-compose.yml" || exit 1; done'
if setup badsentry DOMAIN=exam.college.in SENTRY_DSN='https://sentry.io/x'; then fail "a Sentry address that is not one is refused"; else
  check "a Sentry address that is not one is refused" 'grep -q "SENTRY_DSN should be" "$work/badsentry.log"'
fi
if setup halfcopy DOMAIN=exam.college.in TESTS_COPY_S3_BUCKET=copies; then fail "half of the copy's settings is refused"; else
  check "half of the copy's settings is refused" 'grep -q "second copy needs all of these" "$work/halfcopy.log"'
fi

# --- Code Studio's web judge: off unless asked for, kept once it is ------------
check "web judge: not set up unless asked for" '[[ -z "$(get one WEB_JUDGE)" && -z "$(get one WEB_RUNNER_URL)" ]]'
setup split DOMAIN=api.staging.example.in WEB_JUDGE=on STUDIO_PREVIEW_ORIGIN=https://preview.example.in
setup split DOMAIN=api.staging.example.in
check "web judge: on, its address follows, and both are kept" '[[ "$(get split WEB_RUNNER_URL)" == http://webjudge:4000 && "$(get split STUDIO_PREVIEW_ORIGIN)" == https://preview.example.in ]]'
setup split DOMAIN=api.staging.example.in WEB_JUDGE_SERVERS=on
setup split DOMAIN=api.staging.example.in
check "web judge's servers: a switch of their own, kept once on" '[[ -z "$(get one WEB_JUDGE_SERVERS)" && "$(get split WEB_JUDGE_SERVERS)" == on && "$(get one WEB_JUDGE_MEMORY)" == 1g && "$(get split WEB_JUDGE_MEMORY)" == 1536m ]] && grep -q "JUDGE_SERVERS: \${WEB_JUDGE_SERVERS:-off}" "$REPO/docker-compose.yml"'
setup split DOMAIN=api.staging.example.in WEB_JUDGE=off
check "web judge: off again, its address goes" '[[ -z "$(get split WEB_RUNNER_URL)" ]]'
if setup badpreview DOMAIN=exam.college.in STUDIO_PREVIEW_ORIGIN='https://a.in; script-src *'; then fail "a preview origin that is not one is refused"; else
  check "a preview origin that is not one is refused" 'grep -q "STUDIO_PREVIEW_ORIGIN should be" "$work/badpreview.log"'
fi

# --- the commit: what the deploy says, else the checkout's; never kept -------
sha=0123456789abcdef0123456789abcdef01234567
setup split DOMAIN=api.staging.example.in GIT_SHA="$sha"
check "commit: the deploy's, for /api/health" '[[ "$(get split GIT_SHA)" == "$sha" ]]'
setup split DOMAIN=api.staging.example.in
check "commit: else the checkout's own, not the last run's" '[[ "$(get split GIT_SHA)" == "$(git -C "$REPO" rev-parse HEAD)" ]]'
check "commit: the API's container is given it" 'grep -q "GIT_SHA: \${GIT_SHA:-}" "$REPO/docker-compose.yml"'
if setup badsha DOMAIN=exam.college.in GIT_SHA='abc; rm -rf /'; then fail "a commit that is not hex is refused"; else
  check "a commit that is not hex is refused" 'grep -q "GIT_SHA should be a commit id" "$work/badsha.log"'
fi

# --- the runner's CPUs: what the machine has, four at most --------------------
# Docker starts nothing when a limit is above the machine's CPUs. `machine N`
# is a PATH on which nproc answers N.
machine() {
  mkdir -p "$work/cpus-$1"
  printf '#!/bin/sh\necho %s\n' "$1" >"$work/cpus-$1/nproc"
  chmod +x "$work/cpus-$1/nproc"
  printf '%s' "$work/cpus-$1:$PATH"
}
setup small PATH="$(machine 2)" DOMAIN=exam.college.in
check "two CPUs: the runner may use both, and no more" '[[ "$(get small RUNNER_CPUS)" == 2 ]]'
setup small PATH="$(machine 16)" DOMAIN=exam.college.in
check "the same machine made larger: four, as before" '[[ "$(get small RUNNER_CPUS)" == 4 ]]'

# --- the code runner: a setup (and so a deploy) fails when it is not up -------
# The runner answers /health only after its sandbox ran a program; one that
# exits at start (staging, 1 Dec 2026: no CAP_SYS_ADMIN) must stop the deploy.
# This `docker` answers `compose … exec` as $FAKE_RUNNER says (up, or never)
# and logs every call; `sleep` returns at once.
mkdir -p "$work/fake"
cat >"$work/fake/docker" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$*" >>"$FAKE_LOG"
case " $* " in
  *" exec "*) [[ "$FAKE_RUNNER" == up ]] ;;
  *" run "*) [[ "$FAKE_RUNNER" == up ]] || { echo "The sandbox self-test failed at room" >&2; exit 1; } ;;
  *" ps "*) [[ "${FAKE_OLD:-}" != serving ]] || echo c1 ;;
  *" logs "*) echo "The sandbox self-test failed at unshare: unshare: unshare failed: Operation not permitted" ;;
  *) exit 0 ;;
esac
EOF
printf '#!/bin/sh\n' >"$work/fake/sleep"
chmod +x "$work/fake/docker" "$work/fake/sleep"
runner() {
  env -i PATH="$work/fake:$PATH" HOME="$work" ENV_FILE="$work/$1.env" FAKE_LOG="$work/$1-$2.calls" FAKE_RUNNER="$2" RUNNER_WAIT_TRIES=3 \
    "$REPO/scripts/setup-server.sh" --check-runner >"$work/$1-$2.log" 2>&1
}
if runner split up; then pass "runner up: the check passes"; else fail "runner up: the check passes"; fi
check "runner up: asked from the API's container, over the API's own address for it" \
  'grep -q " exec -T api node -e .*process.env.RUNNER_URL + \"/health\"" "$work/split-up.calls"'
check "runner up: with Supabase's compose file, as the setup starts it" 'grep -q "external-db.yml exec -T api" "$work/split-up.calls"'
if runner one up; then
  check "one machine: the same check, without that file" '! grep -q external-db "$work/one-up.calls" && grep -q " exec -T api " "$work/one-up.calls"'
else fail "one machine: the same check, without that file"; fi
if runner split down; then fail "runner down: the check fails"; else
  check "runner down: the check fails after every try, with the runner's log and where to look" \
    '[[ "$(grep -c " exec " "$work/split-down.calls")" == 3 ]] && grep -q "logs --tail 40 runner" "$work/split-down.calls" && grep -q "unshare failed" "$work/split-down.log" && grep -q "Code runner" "$work/split-down.log"'
fi
if env -i PATH="$work/fake:$PATH" ENV_FILE="$work/none.env" FAKE_LOG="$work/none.calls" "$REPO/scripts/setup-server.sh" --check-runner >"$work/none.log" 2>&1; then
  fail "no settings file: nothing to check"
else check "no settings file: nothing to check" 'grep -q "set the machine up first" "$work/none.log"'; fi
check "the full setup checks the runner after the API, before it reports done" \
  'awk "/^echo \"The API answers.\"/ { a = NR } /^check_runner\$/ { c = NR } /^say \"Done.\"/ { d = NR } END { exit !(a && c > a && d > c) }" "$REPO/scripts/setup-server.sh"'

# --- the new runner is tried before the old one goes ---------------------------
try() {
  env -i PATH="$work/fake:$PATH" HOME="$work" ENV_FILE="$work/split.env" FAKE_LOG="$work/try-$1-$2.calls" FAKE_RUNNER="$1" FAKE_OLD="$2" \
    "$REPO/scripts/setup-server.sh" --try-runner >"$work/try-$1-$2.log" 2>&1
}
if try up serving; then
  check "new runner: tried in a throwaway container of the service, built first, and nothing started" \
    'grep -q "external-db.yml build runner" "$work/try-up-serving.calls" && grep -q "run --rm --no-deps -T runner node packages/runner/dist/main.js --self-test" "$work/try-up-serving.calls" && ! grep -q " up " "$work/try-up-serving.calls"'
else fail "new runner: tried in a throwaway container of the service"; fi
if try down serving; then fail "new runner: one that cannot run a program stops the deploy, the old one serving"; else
  check "new runner: one that cannot run a program stops the deploy, the old one serving" \
    'grep -q "nothing was replaced" "$work/try-down-serving.log" && grep -q "failed at room" "$work/try-down-serving.log" && ! grep -Eq " (up|rm|stop|down) " "$work/try-down-serving.calls"'
fi
if try down none; then pass "new runner: with none running there is nothing to keep, and the setup goes on"; else fail "new runner: with none running there is nothing to keep, and the setup goes on"; fi
check "the full setup tries the runner before it starts anything, either way the database is" \
  '[[ "$(grep -c "^  try_runner$" "$REPO/scripts/setup-server.sh")" == 2 ]] && awk "/^  try_runner\$/ { t = NR } / up -d --build/ && !/^#/ { if (!t || NR < t) bad = 1; t = 0 } END { exit bad }" "$REPO/scripts/setup-server.sh"'

# --- refused ----------------------------------------------------------------
if setup same DOMAIN=exam.example.in APP_DOMAIN=exam.example.in; then fail "the pages and the API on one name are refused"; else
  check "the pages and the API on one name are refused" 'grep -q "must differ" "$work/same.log"'
fi
if setup bad DOMAIN=api.example.in DATABASE_URL=mysql://x; then fail "a database URL that is not Postgres is refused"; else pass "a database URL that is not Postgres is refused"; fi

# --- compose: the API alone does not wait for a local database ----------------
if command -v docker >/dev/null && docker compose version >/dev/null 2>&1; then
  set -a
  # shellcheck disable=SC1090
  . "$work/split.env"
  set +a
  out="$(docker compose --project-directory "$REPO" -f "$REPO/docker-compose.yml" -f "$REPO/deploy/vm/external-db.yml" config api)"
  check "compose: the API uses Supabase's database" 'grep -q "DATABASE_URL: $db" <<<"$out"'
  check "compose: and starts without the local one" '! grep -q "service_healthy\|service_completed_successfully" <<<"$out"'
  check "compose: the API is told the commit it runs" 'grep -q "GIT_SHA: $(get split GIT_SHA)" <<<"$out"'
  check "compose: and how many proxies back the client is" 'grep -q "TRUST_PROXY_HOPS: \"2\"" <<<"$out"'
  two="$(RUNNER_CPUS=2 docker compose --project-directory "$REPO" -f "$REPO/docker-compose.yml" -f "$REPO/deploy/vm/external-db.yml" config runner)"
  plain="$(env -u RUNNER_CPUS docker compose --project-directory "$REPO" -f "$REPO/docker-compose.yml" config runner)"
  check "compose: the runner's CPU limit is the settings file's" 'grep -q "cpus: 2$" <<<"$two"'
  check "compose: and four where nothing sets it" 'grep -q "cpus: 4$" <<<"$plain"'
fi

if ((failures > 0)); then
  printf '\n%d failed\n' "$failures"
  exit 1
fi
printf '\nall passed\n'
