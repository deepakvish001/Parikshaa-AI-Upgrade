#!/bin/bash
check_parcels() {
  # TODO: $1 has the booked numbers, $2 the scanned numbers
  :
}

export LC_ALL=C
read -r a b
dir=$(mktemp -d)
for ((i = 0; i < a; i++)); do
  read -r x
  echo "$x"
done > "$dir/booked"
for ((i = 0; i < b; i++)); do
  read -r x
  echo "$x"
done > "$dir/scanned"
check_parcels "$dir/booked" "$dir/scanned"
rm -r "$dir"
