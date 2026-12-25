#!/bin/bash
export LC_ALL=C

check_log() {
# $1 is the log file: print the good lines rewritten, then "bad K"
:
}

box=$(mktemp -d)
trap 'rm -rf "$box"' EXIT
cat > "$box/calls.log"
check_log "$box/calls.log"
