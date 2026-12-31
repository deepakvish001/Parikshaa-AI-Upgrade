#!/usr/bin/env bash
# Production's machine, the first time (docs/PRODUCTION.md). On a new Ubuntu 24.04 server, as root:
#
#   curl -fsSL https://raw.githubusercontent.com/deepakvish001/Parikshaa-AI-Upgrade/main/scripts/production-first.sh -o first.sh
#   sudo bash first.sh
#
# It asks for what only you know (the new Supabase project's address and key, the email sender), and does the rest:
# the user and the key GitHub deploys with, the code, the database's tables, then scripts/setup-server.sh, and
# Parikshaa's own organisation with you as its owner. At the end it shows what to paste into Vercel and GitHub.
# What you type goes into this machine's settings and nowhere else.
#
# Run it again at any time: it keeps every key and secret it made. It stops before changing anything when the
# database is staging's, or when this machine already serves another site.
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/deepakvish001/Parikshaa-AI-Upgrade.git}"
BRANCH="${BRANCH:-main}"
ENV_FILE="${ENV_FILE:-/etc/parikshaa.env}"
DEPLOY_USER=deploy
DEPLOY_HOME="${DEPLOY_HOME:-/home/$DEPLOY_USER}"
SUDOERS="${SUDOERS:-/etc/sudoers.d/parikshaa-deploy}"
HOST_KEY="${HOST_KEY:-/etc/ssh/ssh_host_ed25519_key.pub}"
KEEP="${KEEP:-/root/parikshaa-production}"
# Staging's Supabase project: production never runs on its data.
STAGING_REF=sjjbicutbofkfatnvczk

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
die() { printf '\n\033[31m%s\033[0m\n' "$*" >&2; exit 1; }
existing() { if [[ -r "$ENV_FILE" ]]; then sed -n "s/^$1='\(.*\)'\$/\1/p" "$ENV_FILE" | tail -n 1; fi; }

# ask NAME "question" [default] [secret]: the environment, then this machine's settings, then the person here.
ask() {
  local name="$1" prompt="$2" default="${3:-}" secret="${4:-}" current="${!1:-}"
  [[ -n "$current" ]] || current="$(existing "$name")"
  if [[ -z "$current" ]]; then
    [[ -z "$default" ]] || prompt+=" [$default]"
    if [[ "$secret" == secret ]]; then read -r -s -p "$prompt: " current && echo; else read -r -p "$prompt: " current; fi
    current="${current:-$default}"
  fi
  [[ -n "$current" ]] || die "$name is needed."
  [[ "$current" != *"'"* ]] || die "$name cannot contain a single quote."
  printf -v "$name" '%s' "$current"
}
# A password as it goes in an address: Supabase's own may hold @, / or #.
encoded() {
  local LC_ALL=C text="$1" i c
  for ((i = 0; i < ${#text}; i++)); do
    c="${text:i:1}"
    case "$c" in [A-Za-z0-9._~-]) printf '%s' "$c" ;; *) printf '%%%02X' "'$c" ;; esac
  done
}

if [[ "${ANY_MACHINE:-}" != yes ]]; then # yes: the tests
  [[ $EUID -eq 0 ]] || die "Run as root: sudo bash $0"
  # shellcheck disable=SC1091
  . /etc/os-release
  [[ "${ID:-}" == ubuntu ]] || die "This sets up Ubuntu 24.04; this is ${PRETTY_NAME:-unknown}."
fi

say "Names"
served="$(existing APP_DOMAIN)"
[[ -z "$served" || -z "${APP_DOMAIN:-}" || "$served" == "$APP_DOMAIN" ]] || die "This machine already serves $served: production needs one of its own. Nothing was changed."
[[ "$served" != staging.* ]] || die "This machine already serves $served: production needs one of its own. Nothing was changed."
ask APP_DOMAIN "The site's address (pages, on Vercel)" www.parikshaa.org
ask DOMAIN "This machine's address (the API)" api.parikshaa.org
for name in "$APP_DOMAIN" "$DOMAIN"; do
  [[ "$name" =~ ^[a-z0-9.-]+\.[a-z]{2,}$ ]] || die "An address is a name such as www.parikshaa.org, not $name."
  [[ "$name" != *staging* ]] || die "$name is staging's: this script is for production."
done
[[ "$APP_DOMAIN" != "$DOMAIN" ]] || die "The site and this machine need two different addresses."

say "Database: the new Supabase project"
if [[ -z "${MIGRATE_DATABASE_URL:-}" ]]; then
  echo "Supabase: Connect, then \"Session pooler\". Paste that address as it is, [YOUR-PASSWORD] and all."
fi
ask MIGRATE_DATABASE_URL "Session pooler address"
pattern='^postgres(ql)?://postgres\.([a-z0-9]{20}):(.+)@([a-z0-9-]+\.pooler\.supabase\.com):[0-9]+/postgres(\?.*)?$'
[[ "$MIGRATE_DATABASE_URL" =~ $pattern ]] ||
  die "That is not a session pooler address: it looks like postgresql://postgres.<project>:[YOUR-PASSWORD]@….pooler.supabase.com:5432/postgres."
ref="${BASH_REMATCH[2]}" db_password="${BASH_REMATCH[3]}" pooler="${BASH_REMATCH[4]}"
[[ "$ref" != "$STAGING_REF" ]] || die "That is staging's database. Production needs a Supabase project of its own. Nothing was changed."
if [[ "$db_password" == "[YOUR-PASSWORD]" ]]; then
  ask PRODUCTION_DB_PASSWORD "The database's password (not shown as you type)" "" secret
  # shellcheck disable=SC2153 # ask sets it
  db_password="$(encoded "$PRODUCTION_DB_PASSWORD")"
fi
MIGRATE_DATABASE_URL="postgresql://postgres.$ref:$db_password@$pooler:5432/postgres"
ask SUPABASE_SECRET_KEY "Secret key: Supabase, Project Settings, API Keys (sb_secret_…, not shown as you type)" "" secret
[[ "$SUPABASE_SECRET_KEY" == sb_secret_* ]] || die "The secret key begins with sb_secret_."

# The API's own role, with the password it has here already or a new one.
runtime="$(existing DATABASE_URL)"
if [[ -n "$runtime" ]]; then
  [[ "$runtime" == *"parikshaa_app.$ref:"* ]] || die "This machine already runs on another database. Nothing was changed."
else
  runtime="postgresql://parikshaa_app.$ref:$(openssl rand -hex 32)@$pooler:6543/postgres"
fi

say "You, and email"
ask ADMIN_EMAIL "Your email: you sign in to the console with it"
[[ "$ADMIN_EMAIL" =~ ^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$ ]] || die "That is not an email address."
ask OWNER_NAME "Your name, as the console shows it"
ask OWNER_PASSWORD "A password for the console, 12 characters or more (not shown as you type)" "" secret
((${#OWNER_PASSWORD} >= 12)) || die "The console's password needs 12 characters or more."
ask SMTP_URL "Email server: smtps://USER:PASSWORD@host:465 (not shown as you type)" "" secret
[[ "$SMTP_URL" =~ ^smtps?://[^[:space:]]+:[^[:space:]]+@[A-Za-z0-9.-]+(:[0-9]+)?/?$ ]] || die "The email server looks like smtps://USER:PASSWORD@smtp.example.in:465."
ask EMAIL_FROM "Emails come from" "Parikshaa <no-reply@${APP_DOMAIN#www.}>"

here="$(curl -fsS -4 -m 10 https://api.ipify.org 2>/dev/null || true)"
there="$(getent ahostsv4 "$DOMAIN" | awk 'NR==1 {print $1}' || true)"
if [[ -n "$here" && "$here" != "$there" ]]; then
  echo "Note: $DOMAIN points at ${there:-nothing yet}, and this machine is $here. Point it here (an A record); HTTPS starts by itself once it does."
fi

say "The user and the key GitHub deploys with"
id -u "$DEPLOY_USER" >/dev/null 2>&1 || useradd --create-home --home-dir "$DEPLOY_HOME" --shell /bin/bash "$DEPLOY_USER"
printf '%s ALL=(ALL) NOPASSWD:ALL\n' "$DEPLOY_USER" >"$SUDOERS" && chmod 440 "$SUDOERS"
install -d -m 700 "$KEEP"
[[ -s "$KEEP/deploy-key" ]] || ssh-keygen -q -t ed25519 -N '' -C "github deploys to $DOMAIN" -f "$KEEP/deploy-key"
install -d -m 700 "$DEPLOY_HOME/.ssh"
public="$(cat "$KEEP/deploy-key.pub")"
grep -qxF "$public" "$DEPLOY_HOME/.ssh/authorized_keys" 2>/dev/null || printf '%s\n' "$public" >>"$DEPLOY_HOME/.ssh/authorized_keys"
chmod 600 "$DEPLOY_HOME/.ssh/authorized_keys"
chown -R "$DEPLOY_USER:$DEPLOY_USER" "$DEPLOY_HOME/.ssh"

say "The code"
command -v git >/dev/null || { apt-get update -q && apt-get install -y -q git; }
repo="$DEPLOY_HOME/parikshaa"
[[ -d "$repo/.git" ]] || runuser -u "$DEPLOY_USER" -- git clone --quiet --branch "$BRANCH" "$REPO_URL" "$repo"

# Institutions do not sign themselves up here until the owner says so. No model key: what needs one says it is not on.
# Vercel, then Caddy, are in front of the API, as on staging, where that was measured: two hops.
DOMAIN="$DOMAIN" APP_DOMAIN="$APP_DOMAIN" DATABASE_URL="$runtime" MIGRATE_DATABASE_URL="$MIGRATE_DATABASE_URL" \
  SUPABASE_URL="https://$ref.supabase.co" SUPABASE_SECRET_KEY="$SUPABASE_SECRET_KEY" ADMIN_EMAIL="$ADMIN_EMAIL" \
  SMTP_URL="$SMTP_URL" EMAIL_FROM="$EMAIL_FROM" ANTHROPIC_API_KEY="${ANTHROPIC_API_KEY:-$(existing ANTHROPIC_API_KEY | grep . || echo not-set)}" \
  SELF_SIGNUP="${SELF_SIGNUP:-$(existing SELF_SIGNUP | grep . || echo off)}" TRUST_PROXY_HOPS=2 \
  "$repo/scripts/setup-server.sh"

say "Parikshaa's own organisation, and you as its owner"
compose=(docker compose --project-directory "$repo" --env-file "$ENV_FILE" -f "$repo/docker-compose.yml" -f "$repo/deploy/vm/external-db.yml")
# shellcheck disable=SC2016 # read inside the container
made="$(printf '%s\n' "$OWNER_PASSWORD" "$ADMIN_EMAIL" "$OWNER_NAME" | "${compose[@]}" exec -T api sh -c \
  'IFS= read -r PARIKSHAA_OWNER_PASSWORD; IFS= read -r email; IFS= read -r name; export PARIKSHAA_OWNER_PASSWORD; exec node packages/api/dist/admin-cli.js --org parikshaa --org-name Parikshaa --email "$email" --name "$name"' 2>&1)" ||
  [[ "$made" == *"already uses"* ]] || die "The owner's account was not made: $made"
echo "$made"

umask 077
cat >"$KEEP/paste-these.txt" <<EOF
VERCEL: the new project, Settings, Environment Variables (Production and Preview)
  PARIKSHAA_EDGE_SECRET = $(existing PARIKSHAA_EDGE_SECRET)

GITHUB: Settings, Environments, production. Secrets:
  MIGRATE_DATABASE_URL = $MIGRATE_DATABASE_URL
  VM_SSH_KEY = every line below, the BEGIN and END lines too
$(cat "$KEEP/deploy-key")

GITHUB: the same place. Variables:
  VM_HOST = $DOMAIN
  VM_USER = $DEPLOY_USER
  VM_KNOWN_HOSTS = $DOMAIN $(cut -d' ' -f1,2 "$HOST_KEY")
  APP_URL = https://$APP_DOMAIN
  API_ORIGIN = https://$DOMAIN
  VITE_LEARN_V2 = on

From Vercel, into the same GitHub place:
  VERCEL_TOKEN (a secret), VERCEL_ORG_ID and VERCEL_PROJECT_ID (variables)
EOF
say "Done here. Paste these; never into a chat."
cat "$KEEP/paste-these.txt"
cat <<EOF

Kept on this machine, for root alone: $KEEP/paste-these.txt
Copy $ENV_FILE into your password manager now: without its PARIKSHAA_DATA_KEY, sealed answers never open again.
Once GitHub has everything, remove the copies: rm -r $KEEP
EOF
