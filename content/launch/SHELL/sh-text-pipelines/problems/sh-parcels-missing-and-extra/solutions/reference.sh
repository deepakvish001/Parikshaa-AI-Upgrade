#!/bin/bash
check_parcels() {
  comm -23 <(sort -u "$1") <(sort -u "$2") | sort -n | sed 's/^/MISSING /'
  comm -13 <(sort -u "$1") <(sort -u "$2") | sort -n | sed 's/^/EXTRA /'
  echo "OK $(comm -12 <(sort -u "$1") <(sort -u "$2") | wc -l)"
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
