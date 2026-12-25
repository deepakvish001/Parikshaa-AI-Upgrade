#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
read -r q
cat > "$dir/bills"

report() {
    awk '
        !($1 in count) { name[++n] = $1; item[$1] = $2; top[$1] = $3 }
        {
            count[$1]++
            net[$1] += $3
            all += $3
            if ($3 + 0 >= top[$1] + 0) { item[$1] = $2; top[$1] = $3 }
        }
        END {
            for (i = 1; i <= n; i++) {
                c = name[i]
                printf "%s bills=%d net=%d top=%s:%d\n", c, count[c], net[c], item[c], top[c]
            }
            printf "ALL bills=%d net=%d\n", NR, all
        }
    ' "$1"
}

report "$dir/bills"
