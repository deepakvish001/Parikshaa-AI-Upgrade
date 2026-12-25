#!/bin/bash
loan_list() {
  # TODO: $1 has "id name" lines, $2 has "id book" lines
  :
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
