#!/bin/bash
export LC_ALL=C

compare() {
    awk '
        FILENAME == ARGV[1] { a[FNR] = $1; n = FNR; next }
        {
            m = FNR
            x = (FNR in a) ? a[FNR] : "-"
            if (x "" != $1 "") { c++; print "ball " FNR ": A=" x " B=" $1 }
        }
        END {
            for (k = m + 1; k <= n; k++) { c++; print "ball " k ": A=" a[k] " B=-" }
            print "mismatches " c + 0
        }
    ' "$1" "$2"
}

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
touch "$dir/a" "$dir/b"
awk -v d="$dir" '$0 == "--" { second = 1; next } { print > (d (second ? "/b" : "/a")) }'
compare "$dir/a" "$dir/b"
