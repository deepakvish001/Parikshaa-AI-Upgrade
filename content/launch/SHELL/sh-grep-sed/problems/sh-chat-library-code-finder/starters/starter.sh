#!/bin/bash
export LC_ALL=C
find_codes() {
# print every book code from standard input, one a line
:
}
out=$(find_codes)
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo NONE
fi
