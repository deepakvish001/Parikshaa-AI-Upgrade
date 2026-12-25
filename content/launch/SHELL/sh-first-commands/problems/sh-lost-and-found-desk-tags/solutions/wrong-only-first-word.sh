#!/bin/bash
export LC_ALL=C

tag() {
  local class section item
  read -r class section item rest
  printf '%s -> %s-%s\n' "$item" "$class" "$section"
}

read -r n
for ((i = 0; i < n; i++)); do
  tag
done
