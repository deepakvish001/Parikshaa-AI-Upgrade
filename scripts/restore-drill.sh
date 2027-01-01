#!/usr/bin/env bash
# Restore drill (ROADMAP §10): prove a backup restores, not just that it exists.
#
#   SOURCE_URL=postgres://parikshaa_backup:…@db/parikshaa \
#   ADMIN_URL=postgres://postgres:…@db/postgres \
#   ./scripts/restore-drill.sh
#
# 1. Takes a dump of SOURCE_URL (or restores DUMP=path if given — the file
#    your nightly backup job wrote, which is the one that matters).
# 2. Restores it into a scratch database on ADMIN_URL's server.
# 3. Verifies every ledger chain in the restored copy and, when it took the
#    dump itself, compares row counts table by table: counted in the very
#    snapshot the dump was taken in, so a source in use compares exactly too.
# 4. Drops the scratch database (KEEP=1 to keep it), and prints how long each
#    step took: the restore time is your recovery time for this data size.
#
# SOURCE_URL must be a role that bypasses row-level security: the ledger
# forces it even on its owner, so a dump as the owner fails. Create one once:
#
#   CREATE ROLE parikshaa_backup LOGIN PASSWORD '…' BYPASSRLS;
#   GRANT pg_read_all_data TO parikshaa_backup;
#
# SCHEMA=public dumps that schema alone, as a managed database (Supabase) needs,
# whose other schemas are the provider's. The roles the dump grants to are made
# on the restore server when they are missing, without a login.
#
# Needs pg_dump, pg_restore, psql and a built checkout (npm run build).
# Exits non-zero if anything does not match.
set -euo pipefail

: "${SOURCE_URL:?set SOURCE_URL to the database to back up, as a role that bypasses row-level security}"
: "${ADMIN_URL:?set ADMIN_URL to a role that may create databases on the restore server}"
here="$(cd "$(dirname "$0")/.." && pwd)"
scratch="parikshaa_restore_drill_$(date -u +%Y%m%d%H%M%S)"
restore_url="$(printf '%s' "$ADMIN_URL" | sed -E "s#/[^/?]+(\?|$)#/${scratch}\1#")"
started=$(date +%s)
elapsed() { echo "$(( $(date +%s) - started ))s"; }

COUNTS="SELECT string_agg(format('%s=%s', relname, n), ' ' ORDER BY relname) FROM (
    SELECT c.relname, (xpath('/row/n/text()', query_to_xml(format('SELECT count(*) AS n FROM %I.%I', n.nspname, c.relname), false, true, '')))[1]::text AS n
      FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
     WHERE n.nspname = 'public' AND c.relkind = 'r') t;"

source_counts=""
if [ -z "${DUMP:-}" ]; then
  DUMP="$(mktemp -d)/parikshaa.dump"
  # One transaction kept open: its snapshot is the dump's and the counts' alike.
  coproc HELD { psql -qAt -v ON_ERROR_STOP=1 "$SOURCE_URL"; }
  held_in="${HELD[1]}" held_out="${HELD[0]}"
  echo "BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY; SELECT pg_export_snapshot();" >&"$held_in"
  read -r -t 60 snapshot <&"$held_out" || { echo "the source did not answer" >&2; exit 1; }
  echo "[$(elapsed)] counting the source's rows"
  tr '\n' ' ' <<<"$COUNTS" >&"$held_in"; echo >&"$held_in"
  read -r -t 600 source_counts <&"$held_out" || { echo "the source's rows could not be counted" >&2; exit 1; }
  dump_started=$(date +%s)
  echo "[$(elapsed)] dumping the source"
  pg_dump --format=custom --snapshot="$snapshot" ${SCHEMA:+--schema="$SCHEMA"} --file="$DUMP" "$SOURCE_URL"
  echo "[$(elapsed)] dumped in $(( $(date +%s) - dump_started ))s"
  echo "COMMIT;" >&"$held_in"
  exec {held_in}>&-
fi
echo "[$(elapsed)] dump is $(du -h "$DUMP" | cut -f1)"

psql -q "$ADMIN_URL" -c "CREATE DATABASE ${scratch}"
cleanup() {
  if [ "${KEEP:-0}" != "1" ]; then psql -q "$ADMIN_URL" -c "DROP DATABASE IF EXISTS ${scratch} WITH (FORCE)"; fi
}
trap cleanup EXIT

# The roles the dump's grants and policies name: this server may have none of them.
named="$(pg_restore --file=- --schema-only "$DUMP" | grep -E '^(GRANT|REVOKE|ALTER DEFAULT PRIVILEGES|CREATE POLICY) ' || true)"
roles="$({
  grep -v '^CREATE POLICY' <<<"$named" | grep -oE ' (TO|FROM|FOR ROLE) [a-z_][a-z0-9_]*' || true
  grep '^CREATE POLICY' <<<"$named" | grep -oE '^CREATE POLICY [^ ]+ ON [^ ]+( AS RESTRICTIVE)?( FOR [A-Z]+)? TO [a-z_][a-z0-9_]*' || true
} | awk '{print $NF}' | sort -u | grep -vxiE 'public|current_user|session_user' || true)"
for role in $roles; do
  psql -q "$ADMIN_URL" -c "DO \$\$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '$role') THEN CREATE ROLE \"$role\" NOLOGIN; END IF; END \$\$"
done
# A dump of one schema makes the schema itself.
if [ -n "${SCHEMA:-}" ]; then psql -q "$restore_url" -c "DROP SCHEMA IF EXISTS \"$SCHEMA\" CASCADE"; fi

restore_started=$(date +%s)
echo "[$(elapsed)] restoring into ${scratch}"
pg_restore --exit-on-error --no-owner --dbname="$restore_url" "$DUMP"
echo "[$(elapsed)] restored in $(( $(date +%s) - restore_started ))s"

echo "[$(elapsed)] verifying every chain in the restored copy"
DATABASE_URL="$restore_url" node "$here/packages/api/dist/verify-all-cli.js"

echo "[$(elapsed)] comparing row counts"
restored_counts="$(psql -At "$restore_url" -c "$COUNTS")"
# A file another job wrote has no counts to hold it to: the source has moved on since.
[ -n "$source_counts" ] || source_counts="$restored_counts"
if [ "$source_counts" != "$restored_counts" ]; then
  echo "row counts differ"
  echo "  source:   $source_counts"
  echo "  restored: $restored_counts"
  exit 1
fi
echo "  every table matches: $restored_counts"
echo "[$(elapsed)] restore drill passed"
