#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/rates"
: > "$dir/register"
: > "$dir/swipes"
awk -v d="$dir" '
    NR == 1 { m = $1; s = $2; next }
    NR <= m + 1 { print > (d "/rates"); next }
    NR <= m + s + 1 { print > (d "/register"); next }
    { print > (d "/swipes") }
'

hostels() {
    awk '
        FILENAME == ARGV[1] { rate[$1] = $2; next }
        FILENAME == ARGV[2] { home[$1] = $2; next }
        {
            if (!($1 in home) || !($2 in rate)) { bad++; next }
            h = home[$1]
            if (!($1 in seen)) { seen[$1] = 1; eaters[h]++ }
            meals[h]++
            amount[h] += rate[$2]
        }
        END {
            order = "sort -k4,4nr -k1,1"
            for (h in meals) printf "%s %d %d %d\n", h, eaters[h], meals[h], amount[h] | order
            close(order)
            printf "rejected %d\n", bad
        }
    ' "$1" "$2" "$3"
}

hostels "$dir/rates" "$dir/register" "$dir/swipes"
