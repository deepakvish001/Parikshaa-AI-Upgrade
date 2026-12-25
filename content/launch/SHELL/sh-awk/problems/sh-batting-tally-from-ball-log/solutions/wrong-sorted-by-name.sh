#!/bin/bash
export LC_ALL=C

tally() {
    sort -s -t, -k1,1 | awk -F, '
        !($1 in balls) { order[++n] = $1 }
        {
            balls[$1]++
            runs[$1] += $3
            if ($3 == "W") out[$1] = 1
        }
        END {
            top = -1
            for (i = 1; i <= n; i++) {
                k = order[i]
                printf "%-14s %3d %3d %6.2f %s\n", k, runs[k], balls[k], runs[k] * 100 / balls[k], (k in out) ? "out" : "notout"
                if (runs[k] > top) { top = runs[k]; best = k }
            }
            print "top", best, top
        }
    '
}

tally
