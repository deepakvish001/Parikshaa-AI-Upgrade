#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/rates"
: > "$dir/register"
: > "$dir/swipes"
awk -v d="$dir" '
    NR == 1 { m = $1; s = $2; next }
    NR <= m + 1 { print > (d "/rates"); next }
    NR <= m + s + 1 { print > (d "/register"); next }
    { print > (d "/swipes") }
'

hostels() {
# TODO: your code here ($1 rates, $2 register, $3 swipes)
:
}

hostels "$dir/rates" "$dir/register" "$dir/swipes"
