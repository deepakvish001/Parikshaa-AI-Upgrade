#!/usr/bin/env bash
# Starts a real MongoDB 9.0 for comparison, on 127.0.0.1:27117, as a replica set of one, and waits until it takes writes.
# FOR TESTS ONLY, on a developer's machine or in a session: its licence (SSPL) does not allow offering it to learners. It is
# fetched from conda-forge into a folder outside the repository, and nothing we ship knows of it.
#   packages/mongo-lite/real/mongod.sh [folder]      (MONGOD=/path/to/mongod uses one that is there)
set -euo pipefail
home="${1:-${TMPDIR:-/tmp}/parikshaa-real-mongo}"
port="${PORT:-27117}"
mkdir -p "$home/data"
if [ -z "${MONGOD:-}" ]; then
  MONGOD="$home/mamba/envs/mongod/bin/mongod"
  if [ ! -x "$MONGOD" ]; then
    curl -sSf -o "$home/micromamba.tar.bz2" https://conda.anaconda.org/conda-forge/linux-64/micromamba-2.10.0-1.tar.bz2
    tar xjf "$home/micromamba.tar.bz2" -C "$home" bin/micromamba
    MAMBA_ROOT_PREFIX="$home/mamba" "$home/bin/micromamba" create -y -n mongod -c conda-forge --override-channels mongodb=9.0 >"$home/install.log"
  fi
fi
# Many small collections are made and dropped: it keeps a file open for each.
ulimit -n 64000 2>/dev/null || ulimit -n "$(ulimit -Hn)"
setsid "$MONGOD" --dbpath "$home/data" --port "$port" --bind_ip 127.0.0.1 --replSet rs0 --wiredTigerCacheSizeGB 0.5 --logpath "$home/mongod.log" --pidfilepath "$home/mongod.pid" >"$home/mongod.out" 2>&1 &
cd "$(dirname "$0")"
node wait.mjs "$port"
echo "MONGO_REAL_URL=mongodb://127.0.0.1:$port/?replicaSet=rs0   stop it with: kill \$(cat $home/mongod.pid)"
