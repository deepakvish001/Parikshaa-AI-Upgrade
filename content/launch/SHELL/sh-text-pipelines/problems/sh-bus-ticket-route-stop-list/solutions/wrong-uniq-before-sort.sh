#!/bin/bash
export LC_ALL=C

used_stops() {
    cut -d, -f2,3 | uniq | sort -t, -k1,1n -k2,2
}

read -r n
pairs=$(head -n "$n" | used_stops)
count=0
if [[ -n $pairs ]]; then
    printf '%s\n' "$pairs"
    count=$(printf '%s\n' "$pairs" | wc -l)
fi
echo "pairs: $count"
