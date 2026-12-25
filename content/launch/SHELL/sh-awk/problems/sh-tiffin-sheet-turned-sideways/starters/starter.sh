#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
read -r r
cat > "$dir/sheet"

turn() {
# TODO: your code here ($1 is the sheet)
:
}

turn "$dir/sheet"
