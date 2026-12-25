#!/bin/bash
export LC_ALL=C
real_lines() {
# print only the real lines of standard input
:
}
out=$(real_lines)
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo EMPTY
fi
