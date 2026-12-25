#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
read -r q
cat > "$dir/bills"

report() {
# TODO: your code here ($1 is the file of bills)
:
}

report "$dir/bills"
