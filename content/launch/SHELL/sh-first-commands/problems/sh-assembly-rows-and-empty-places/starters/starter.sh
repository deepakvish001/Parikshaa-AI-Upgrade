#!/bin/bash
rows() {
  local s=$1 k=$2
  # TODO: print the three numbers
}

read -r t
for ((i = 0; i < t; i++)); do
  read -r s k
  rows "$s" "$k"
done
