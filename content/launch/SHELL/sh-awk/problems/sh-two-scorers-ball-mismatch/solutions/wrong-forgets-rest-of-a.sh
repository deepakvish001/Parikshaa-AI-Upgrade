#!/bin/bash
export LC_ALL=C

compare() {
    awk '
        FILENAME == ARGV[1] { a[FNR] = $0; n = FNR; next }
        {
            m = FNR
            x = (FNR in a) ? a[FNR] : "-"
            if (x "" != $0 "") { c++; print "ball " FNR ": A=" x " B=" $0 }
        }
        END {
            print "mismatches " c + 0
        }
    ' "$1" "$2"
}

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
touch "$dir/a" "$dir/b"
awk -v d="$dir" '$0 == "--" { second = 1; next } { print > (d (second ? "/b" : "/a")) }'
compare "$dir/a" "$dir/b"
