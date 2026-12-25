#!/bin/bash
export LC_ALL=C

board() {
    awk '
        BEGIN { top = -1; best = "none" }
        $3 >= 10 {
            r = $2 * 100 / $3
            printf "%-12s|%7.2f\n", $1, r
            c++
            if ($2 + 0 > top) { top = $2 + 0; best = $1 }
        }
        END { printf "listed %d\nbest %s\n", c, best }
    '
}

board
