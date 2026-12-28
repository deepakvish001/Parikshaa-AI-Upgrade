#!/usr/bin/env bash
# The code runner's whole suite (packages/runner) in a throwaway gVisor sandbox, as its programs run in production:
# `runsc do`, a copy-on-write view of this machine without a network. As root. RUNSC names the program when it is not on
# the PATH (https://gvisor.dev/docs/user_guide/install/). Arguments go to vitest: src/private.test.ts, or -t "java".
set -euo pipefail
cd "$(dirname "$0")/.."
runsc=${RUNSC:-runsc}
command -v "$runsc" >/dev/null || { echo "There is no runsc: install gVisor, or set RUNSC" >&2; exit 2; }
# As Docker starts the runner's container (docker-compose.yml): its default capabilities and SYS_ADMIN, none inheritable.
caps=-all
for cap in chown dac_override fsetid fowner mknod net_raw setgid setuid setfcap setpcap net_bind_service sys_chroot kill audit_write sys_admin; do caps+=",+$cap"; done
exec "$runsc" --ignore-cgroups --network=none "do" --cwd "$PWD/packages/runner" \
  setpriv --inh-caps=-all --bounding-set="$caps" -- node ../../node_modules/vitest/vitest.mjs run "$@"
