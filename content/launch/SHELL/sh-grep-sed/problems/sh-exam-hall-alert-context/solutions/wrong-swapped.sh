#!/bin/bash
export LC_ALL=C
read -r before after
show_alerts() {
    grep -A "$1" -B "$2" -E '^[0-9]{2}:[0-9]{2} ALERT( |$)'
}
out=$(show_alerts "$before" "$after")
if [[ -n $out ]]; then
    printf '%s\n' "$out"
else
    echo 'ALL CALM'
fi
