#!/bin/bash
export LC_ALL=C

tag() {
  local class section item
  read -r class section item
  echo $item "->" "$class-$section"
}

read -r n
for ((i = 0; i < n; i++)); do
  tag
done
