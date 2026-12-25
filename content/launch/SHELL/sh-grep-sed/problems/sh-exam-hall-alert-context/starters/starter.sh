#!/bin/bash
export LC_ALL=C
read -r before after
show_alerts() {
# $1 lines before and $2 lines after each alert line of standard input
:
}
out=$(show_alerts "$before" "$after")
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo 'ALL CALM'
fi
