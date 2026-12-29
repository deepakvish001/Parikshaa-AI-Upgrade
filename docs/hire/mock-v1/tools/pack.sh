#!/usr/bin/env bash
# Mock ko ek alag folder me jodo (bahar dikhane ke liye), v7 ki files samet. Chalana: tools/pack.sh <naya folder>
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"; v7="$here/../../learn/mock-v7"; out="${1:?naya folder do}"
mkdir -p "$out/v7/fonts"; cp "$here"/*.js "$here/hire.css" "$out/"
cp "$v7/style.css" "$v7/logos.js" "$v7/logo/parikshaa-mark.svg" "$out/v7/"; cp "$v7/fonts/"*.woff2 "$out/v7/fonts/"
sed -e 's#../../learn/mock-v7/logo/#v7/#; s#../../learn/mock-v7/#v7/#' "$here/index.html" > "$out/index.html"
