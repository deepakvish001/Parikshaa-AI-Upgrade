#!/bin/bash
loan_list() {
  local rows free
  rows=$(join -a 1 -e - -o 0,1.2,2.2 <(sort -k1,1 "$1") <(sort -s -k1,1 "$2") | sort -s -k1,1n)
  echo "$rows"
  free=$(awk '$3 == "-" {print $2}' <<< "$rows" | paste -sd, -)
  echo "free: ${free:-none}"
}

export LC_ALL=C
read -r m k
dir=$(mktemp -d)
for ((i = 0; i < m; i++)); do
  read -r line
  echo "$line"
done > "$dir/members"
for ((i = 0; i < k; i++)); do
  read -r line
  echo "$line"
done > "$dir/loans"
loan_list "$dir/members" "$dir/loans"
rm -r "$dir"
