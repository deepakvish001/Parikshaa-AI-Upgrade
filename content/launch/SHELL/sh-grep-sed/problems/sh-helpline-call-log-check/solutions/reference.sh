#!/bin/bash
export LC_ALL=C

check_log() {
    local day='(0[1-9]|[12][0-9]|3[01])' month='(0[1-9]|1[0-2])'
    local clock='(([01][0-9]|2[0-3]):[0-5][0-9])'
    local shape="^$day/$month/(20[0-9]{2}) $clock (\+91-|0)?[6-9][0-9]{5}([0-9]{4}) ([A-F]-[1-9][0-9]?)$"
    sed -En "s#$shape#\3-\2-\1 \4 XXXXXX\7 \8#p" "$1"
    echo "bad $(grep -Evc "$shape" "$1")"
}

box=$(mktemp -d)
trap 'rm -rf "$box"' EXIT
cat > "$box/calls.log"
check_log "$box/calls.log"
