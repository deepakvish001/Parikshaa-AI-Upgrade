#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
awk -v d="$dir" 'NR == 1 { p = $1; next } NR <= p + 1 { print > (d "/prices"); next } { print > (d "/ledger") }'

grid() {
    awk '
        FILENAME == ARGV[1] { price[$1] = $2; next }
        !($1 in known) { known[$1] = 1; day[++d] = $1 }
        {
            cell[$2, $1] += $3
            plates[$2] += $3
            daysum[$1] += $3
            all += $3
            money += $3 * price[$2]
        }
        END {
            d = 0
            for (x in known) day[++d] = x
            line = "item"
            for (j = 1; j <= d; j++) line = line "," day[j]
            print line ",plates,money"
            for (i in plates) {
                line = i
                for (j = 1; j <= d; j++) line = line "," (((i, day[j]) in cell) ? cell[i, day[j]] : "-")
                print line "," plates[i] "," (plates[i] * price[i]) | "sort"
            }
            close("sort")
            line = "TOTAL"
            for (j = 1; j <= d; j++) line = line "," daysum[day[j]]
            print line "," all "," money
        }
    ' "$1" "$2"
}

grid "$dir/prices" "$dir/ledger"
