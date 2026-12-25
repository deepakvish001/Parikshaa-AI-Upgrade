#!/bin/bash
export LC_ALL=C

# Write the function ledger: $1 is the roster file, $2 is the log file.
ledger() {
    :
}

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/roster"
: > "$dir/log"
read -r n m
awk -v n="$n" -v dir="$dir" 'NR <= n { print > (dir "/roster"); next } { print > (dir "/log") }'
ledger "$dir/roster" "$dir/log"
