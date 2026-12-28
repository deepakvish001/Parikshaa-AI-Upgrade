#!/usr/bin/env bash
# The hostile tests of the web judge's server side (packages/webjudge/src/server/sandbox*.test.ts) in throwaway gVisor
# sandboxes: `runsc do`, a copy-on-write view of this machine without a network. As root. RUNSC names the program when it is
# not on the PATH (https://gvisor.dev/docs/user_guide/install/). Arguments go to vitest: -t "disk", for one test.
set -euo pipefail
cd "$(dirname "$0")/.."
runsc=${RUNSC:-runsc}
command -v "$runsc" >/dev/null || { echo "There is no runsc: install gVisor, or set RUNSC" >&2; exit 2; }
# Each file in a sandbox of its own, both at once: they share nothing.
pids=()
# Each part's output whole, one after the other: written side by side they would cover each other.
logs="$(mktemp -d)"
trap 'rm -rf "$logs"' EXIT
for file in sandbox sandbox-limits; do
  "$runsc" --ignore-cgroups --network=none do --cwd "$PWD/packages/webjudge" \
    env REQUIRE_GVISOR=1 node ../../node_modules/vitest/vitest.mjs run "src/server/$file.test.ts" "$@" >"$logs/$file" 2>&1 &
  pids+=($!)
done
failed=0
for pid in "${pids[@]}"; do wait "$pid" || failed=1; done
cat "$logs"/*
exit "$failed"
