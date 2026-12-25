#!/bin/bash
export LC_ALL=C

badge() {
  local roll=$1 motto=$2
  # TODO: print the two lines of the badge
}

read -r n
for ((i = 0; i < n; i++)); do
  read -r roll motto
  badge "$roll" "$motto"
done
