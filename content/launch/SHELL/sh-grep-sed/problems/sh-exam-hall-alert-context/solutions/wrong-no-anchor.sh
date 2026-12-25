#!/bin/bash
export LC_ALL=C
read -r before after
show_alerts() {
    grep -B "$1" -A "$2" -E 'ALERT'
}
out=$(show_alerts "$before" "$after")
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo 'ALL CALM'
fi
