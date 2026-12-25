#!/bin/bash
export LC_ALL=C

compare() {
    # $1 is the file of scorer A, $2 is the file of scorer B
    cat "$1" "$2"
}

dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
touch "$dir/a" "$dir/b"
awk -v d="$dir" '$0 == "--" { second = 1; next } { print > (d (second ? "/b" : "/a")) }'
compare "$dir/a" "$dir/b"
