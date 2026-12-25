#!/bin/bash
export LC_ALL=C
find_codes() {
    grep -o -w -E '[A-Z]{2}[0-9]{3}' | sort -u
}
out=$(find_codes)
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo NONE
fi
