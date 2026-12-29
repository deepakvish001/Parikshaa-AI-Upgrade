#!/usr/bin/env bash
# The hostile tests of the Next.js judge (packages/webjudge/src/next-sandbox.test.ts) in throwaway gVisor sandboxes, two at once:
# `runsc do`, a copy-on-write view of this machine without a network. As root. RUNSC names the program when it is not on the PATH.
# Before it: npm run build, npm ci in packages/webjudge/next-kit, node packages/webjudge/dist/next-warm.js. Arguments go to vitest.
set -euo pipefail
cd "$(dirname "$0")/.."
runsc=${RUNSC:-runsc}
command -v "$runsc" >/dev/null || { echo "There is no runsc: install gVisor, or set RUNSC" >&2; exit 2; }
# As Docker starts the judge's container (docker-compose.nextjudge.yml): its default capabilities, SYS_ADMIN and NET_ADMIN, none inheritable. With
# root's all, the judge can do here what it cannot on the server (28 Dec 2026: it could not read a program's memory there).
caps=-all
for cap in chown dac_override fsetid fowner mknod net_raw setgid setuid setfcap setpcap net_bind_service sys_chroot kill audit_write sys_admin net_admin; do caps+=",+$cap"; done
try() { "$runsc" --ignore-cgroups --network=none do --cwd "$PWD/packages/webjudge" setpriv --inh-caps=-all --bounding-set="$caps" -- env REQUIRE_GVISOR=1 node ../../node_modules/vitest/vitest.mjs run src/next-sandbox.test.ts "$@"; }
if (($#)); then try "$@"; exit; fi
pids=()
# Each part's output whole, one after the other: written side by side they would cover each other.
logs="$(mktemp -d)"
trap 'rm -rf "$logs"' EXIT
for part in "finds no token|early" "gives a problem" "is stopped" "cannot reach|gets a verdict"; do try -t "$part" >"$logs/${#pids[@]}" 2>&1 & pids+=($!); done
failed=0
for pid in "${pids[@]}"; do wait "$pid" || failed=1; done
cat "$logs"/*
exit "$failed"
