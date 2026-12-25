#!/bin/bash
rows() {
  local s=$1 k=$2
  echo "$(((s + k - 1) / k)) $((s % k)) $(((k - s % k) % k))"
}

read -r t
for ((i = 0; i < t; i++)); do
  read -r s k
  rows "$s" "$k"
done
