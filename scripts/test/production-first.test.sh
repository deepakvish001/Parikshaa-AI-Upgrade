#!/usr/bin/env bash
# scripts/production-first.sh against a fake machine: useradd, git, docker and the network are stand-ins, and
# setup-server.sh is the real one with --config-only. Nothing outside a temporary directory is touched.
# Each check is a condition in single quotes, evaluated by `check`.
# shellcheck disable=SC2016,SC2034
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
failures=0
pass() { printf 'ok   %s\n' "$1"; }
fail() { printf 'FAIL %s\n' "$1"; failures=$((failures + 1)); }
check() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

mkdir -p "$work/bin"
fake() { cat >"$work/bin/$1"; chmod +x "$work/bin/$1"; }
fake id <<<'#!/bin/sh
exit 1'
fake useradd <<<'#!/bin/sh
echo "useradd $*" >>"$WORK/calls"'
fake chown <<<'#!/bin/sh
exit 0'
fake curl <<<'#!/bin/sh
echo 203.0.113.7'
fake getent <<<'#!/bin/sh
exit 2'
fake runuser <<'EOF'
#!/usr/bin/env bash
# The clone: the real setup, writing its settings only, and what it was told to migrate with.
echo "clone $*" >>"$WORK/calls"
repo="${*: -1}"
mkdir -p "$repo/.git" "$repo/scripts"
cat >"$repo/scripts/setup-server.sh" <<EOS
#!/usr/bin/env bash
printf '%s' "\$MIGRATE_DATABASE_URL" >"$WORK/migrated-with"
exec "$REAL/scripts/setup-server.sh" --config-only
EOS
chmod +x "$repo/scripts/setup-server.sh"
EOF
fake ssh-keygen <<'EOF'
#!/usr/bin/env bash
out="${*: -1}"
printf '%s\n' "-----BEGIN OPENSSH PRIVATE KEY-----" "k$RANDOM" "-----END OPENSSH PRIVATE KEY-----" >"$out"
echo "ssh-ed25519 AAAADEPLOY$RANDOM github" >"$out.pub"
EOF
fake docker <<'EOF'
#!/usr/bin/env bash
echo "docker $*" >>"$WORK/calls"
[[ "$*" != *" build "* ]] || exit 0
cat >"$WORK/docker-input"
[[ -z "${DOCKER_SAYS:-}" ]] || { echo "$DOCKER_SAYS"; exit 1; }
EOF
echo "ssh-ed25519 AAAAHOSTKEY root@vm" >"$work/host.pub"

ref=abcdefghijklmnopqrst
pooler="aws-0-ap-south-1.pooler.supabase.com"
address="postgresql://postgres.$ref:[YOUR-PASSWORD]@$pooler:5432/postgres"
# run DIR [NAME=value…], the answers on its input.
run() {
  local dir="$work/$1"
  shift
  mkdir -p "$dir/home"
  : >"$work/calls"
  env -i PATH="$work/bin:$PATH" HOME="$work" WORK="$work" REAL="$REPO" ANY_MACHINE=yes ENV_FILE="$dir/env" CADDYFILE="$dir/Caddyfile" \
    DEPLOY_HOME="$dir/home" SUDOERS="$dir/sudoers" HOST_KEY="$work/host.pub" KEEP="$dir/keep" "$@" \
    bash "$REPO/scripts/production-first.sh" >"$dir/log" 2>&1
}
get() { sed -n "s/^$2='\(.*\)'\$/\1/p" "$work/$1/env"; }
answers() { printf '%s\n' "" "" "$address" 'p@ss/w#rd' sb_secret_abc owner@example.in "Asha Rao" "a long password" smtps://u:p@smtp.example.in:465 ""; }

# --- a new machine, every question answered as a person would -----------------
answers | run new || { cat "$work/new/log"; exit 1; }
paste="$work/new/keep/paste-these.txt"
check "new: the usual names when only Enter is pressed" '[[ "$(get new APP_DOMAIN)" == www.parikshaa.org && "$(get new DOMAIN)" == api.parikshaa.org ]]'
check "new: tables are made as the owner, through the session pooler, the password encoded" \
  '[[ "$(cat "$work/migrated-with")" == "postgresql://postgres.$ref:p%40ss%2Fw%23rd@$pooler:5432/postgres" ]]'
check "new: the API runs as its own role, through the transaction pooler" '[[ "$(get new DATABASE_URL)" =~ ^postgresql://parikshaa_app\.$ref:[0-9a-f]{64}@$pooler:6543/postgres$ ]]'
check "new: the database owner's password is not in the machine's settings" '! grep -q "p%40ss\|p@ss" "$work/new/env"'
check "new: storage, email and the hops" '[[ "$(get new SUPABASE_URL)" == https://$ref.supabase.co && "$(get new SUPABASE_SECRET_KEY)" == sb_secret_abc && "$(get new EMAIL_FROM)" == "Parikshaa <no-reply@parikshaa.org>" && "$(get new TRUST_PROXY_HOPS)" == 2 ]]'
check "new: institutions do not sign themselves up, and search engines may look" '[[ "$(get new SELF_SIGNUP)" == off && -z "$(get new ROBOTS)" ]]'
check "new: the owner's account, its password on the input and not on the command line" \
  '[[ "$(head -n 1 "$work/docker-input")" == "a long password" ]] && grep -q -- "--org parikshaa" "$work/calls" && ! grep -q "a long password" "$work/calls" "$work/new/log"'
check "new: what to paste holds the edge secret, the key and the machine's own line" \
  'grep -q "PARIKSHAA_EDGE_SECRET = $(get new PARIKSHAA_EDGE_SECRET)" "$paste" && grep -q "BEGIN OPENSSH PRIVATE KEY" "$paste" && grep -q "VM_KNOWN_HOSTS = api.parikshaa.org ssh-ed25519 AAAAHOSTKEY$" "$paste"'
check "new: it is root's alone" '[[ "$(stat -c %a "$paste")" == 600 && "$(stat -c %a "$work/new/keep")" == 700 ]]'
check "new: GitHub's key may log in" 'grep -qxF "$(cat "$work/new/keep/deploy-key.pub")" "$work/new/home/.ssh/authorized_keys"'
check "new: it says the address does not point here yet" 'grep -q "api.parikshaa.org points at nothing yet, and this machine is 203.0.113.7" "$work/new/log"'

# --- again: nothing new is made, an owner who is there is fine ------------------
before="$(cat "$paste")" url="$(get new DATABASE_URL)" data="$(get new PARIKSHAA_DATA_KEY)"
printf '%s\n' "$address" 'p@ss/w#rd' "Asha Rao" "a long password" | run new DOCKER_SAYS="An account already uses owner@example.in" || { cat "$work/new/log"; exit 1; }
check "again: every key and secret stays" '[[ "$(cat "$paste")" == "$before" && "$(get new DATABASE_URL)" == "$url" && "$(get new PARIKSHAA_DATA_KEY)" == "$data" ]]'
check "again: one line for GitHub's key, no second clone" '[[ "$(wc -l <"$work/new/home/.ssh/authorized_keys")" == 1 ]] && ! grep -q clone "$work/calls"'

# --- refused, before anything changes ------------------------------------------
refused() { # name, words, answers
  if printf '%b' "$3" | run "$1" "${@:4}"; then fail "$1 is refused"; else
    words="$2" dir="$work/$1"
    check "$1 is refused, and nothing was made" 'grep -qF -- "$words" "$dir/log" && [[ ! -s "$work/calls" && ! -e "$dir/keep" ]]'
  fi
}
refused staging-database "That is staging's database" "\n\n${address/$ref/sjjbicutbofkfatnvczk}\n"
refused staging-name "is staging's" "staging.parikshaa.org\n\n"
refused direct-address "not a session pooler address" "\n\npostgresql://postgres:x@db.$ref.supabase.co:5432/postgres\n"
refused publishable-key "begins with sb_secret_" "\n\n$address\npw\nsb_publishable_x\n"
refused short-password "12 characters or more" "\n\n$address\npw\nsb_secret_x\na@b.in\nAsha\nshort\n"
mkdir -p "$work/staging-machine" && echo "APP_DOMAIN='staging.parikshaa.org'" >"$work/staging-machine/env"
refused staging-machine "already serves staging.parikshaa.org" ""
mkdir -p "$work/other-database" && printf '%s\n' "APP_DOMAIN='www.parikshaa.org'" "DOMAIN='api.parikshaa.org'" "DATABASE_URL='postgresql://parikshaa_app.zzzzzzzzzzzzzzzzzzzz:x@$pooler:6543/postgres'" >"$work/other-database/env"
refused other-database "already runs on another database" "$address\npw\nsb_secret_x\n"

# --- setup-server.sh's own part: the tables, before anything starts -------------
migrate() {
  : >"$work/calls"
  PATH="$work/bin:$PATH" WORK="$work" DOCKER_SAYS="${1:-}" DATABASE_URL=postgresql://parikshaa_app.ref:apppass@h:6543/postgres MIGRATE_DATABASE_URL=postgresql://owner-address \
    bash -c 'export WORK DOCKER_SAYS; say() { :; }; die() { echo "$*"; exit 1; }; compose=(docker compose); '"$(sed -n '/^migrate_first()/,/^}/p' "$REPO/scripts/setup-server.sh")"'; migrate_first' >"$work/migrate.log"
}
migrate
check "tables: the owner's address and the API's password go over the input" '[[ "$(cat "$work/docker-input")" == $'"'"'postgresql://owner-address\napppass'"'"' ]] && ! grep -q "owner-address\|apppass" "$work/calls"'
if migrate "password authentication failed"; then fail "tables: a failure stops the setup"; else check "tables: a failure stops the setup" 'grep -q "nothing was started" "$work/migrate.log"'; fi

((failures == 0)) || { echo "$failures failed"; exit 1; }
echo "all passed"
