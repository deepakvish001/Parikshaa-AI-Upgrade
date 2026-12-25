#!/bin/bash
export LC_ALL=C

totals() {
  awk '{ sum[$1] += $2 } END { for (id in sum) print id, sum[id] }' "$1" | sort -k1,1
}

ledger() {
  join <(sort -k1,1 "$1") <(totals "$2") | sort -k3,3nr -k1,1n | sed 's/^/GOT /'
  join -v 1 <(sort -k1,1 "$1") <(totals "$2") | sort -k1,1n | sed 's/^/NONE /'
  join -v 2 <(sort -k1,1 "$1") <(sort -k1,1 "$2") | sort -k1,1n | sed 's/^/GUEST /'
}

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/roster"
: > "$dir/log"
read -r n m
awk -v n="$n" -v dir="$dir" 'NR <= n { print > (dir "/roster"); next } { print > (dir "/log") }'
ledger "$dir/roster" "$dir/log"
