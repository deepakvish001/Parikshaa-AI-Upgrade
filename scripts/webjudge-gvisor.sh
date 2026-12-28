#!/usr/bin/env bash
# The hostile tests of the web judge's server side (packages/webjudge/src/server/sandbox.test.ts) in a throwaway gVisor
# sandbox: `runsc do`, a copy-on-write view of this machine without a network. As root. RUNSC names the program when it is
# not on the PATH (https://gvisor.dev/docs/user_guide/install/). Arguments go to vitest: -t "disk", for one test.
set -euo pipefail
cd "$(dirname "$0")/.."
runsc=${RUNSC:-runsc}
command -v "$runsc" >/dev/null || { echo "There is no runsc: install gVisor, or set RUNSC" >&2; exit 2; }
exec "$runsc" --ignore-cgroups --network=none do --cwd "$PWD/packages/webjudge" node ../../node_modules/vitest/vitest.mjs run src/server/sandbox.test.ts "$@"
