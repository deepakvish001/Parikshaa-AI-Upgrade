#!/bin/bash
export LC_ALL=C

sheet() {
    awk '
        NR == 1 { print "Match: " $0; next }
        {
            s = 0
            for (i = 1; i <= NF; i++) s += $i
            t += s
            print NR - 1, NF, s
        }
        END { print "total", t + 0, "overs", NR - 1 }
    '
}

sheet
