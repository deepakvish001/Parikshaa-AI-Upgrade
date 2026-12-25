#!/bin/bash
export LC_ALL=C
real_lines() {
    grep -v -E '^[[:space:]]*(#|$)'
}
out=$(real_lines)
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo EMPTY
fi
