#!/bin/bash
export LC_ALL=C

used_stops() {
:
}

read -r n
pairs=$(head -n "$n" | used_stops)
count=0
if [[ -n $pairs ]]; then
    printf '%s\n' "$pairs"
    count=$(printf '%s\n' "$pairs" | wc -l)
fi
echo "pairs: $count"
