#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
awk -v d="$dir" 'NR == 1 { p = $1; next } NR <= p + 1 { print > (d "/prices"); next } { print > (d "/ledger") }'

grid() {
# TODO: your code here ($1 is the price list, $2 is the ledger)
:
}

grid "$dir/prices" "$dir/ledger"
