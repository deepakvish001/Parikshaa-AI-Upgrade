#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/prices"
: > "$dir/orders"
awk -v d="$dir" 'NR == 1 { p = $1; next } NR <= p + 1 { print > (d "/prices"); next } { print > (d "/orders") }'

bills() {
    awk '
        FILENAME == ARGV[1] { if (!($1 in price)) price[$1] = $2; next }
        !($1 in total) { name[++n] = $1; total[$1] = 0 }
        {
            if ($2 in price) total[$1] += price[$2] * $3
            else missing[$1]++
        }
        END {
            for (i = 1; i <= n; i++) print name[i], total[name[i]], missing[name[i]] + 0
        }
    ' "$1" "$2"
}

bills "$dir/prices" "$dir/orders"
