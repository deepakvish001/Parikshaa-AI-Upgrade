#!/bin/bash
export LC_ALL=C
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
: > "$dir/prices"
: > "$dir/orders"
awk -v d="$dir" 'NR == 1 { p = $1; next } NR <= p + 1 { print > (d "/prices"); next } { print > (d "/orders") }'

bills() {
# TODO: your code here ($1 is the price list, $2 is the orders)
:
}

bills "$dir/prices" "$dir/orders"
