#!/bin/bash
export LC_ALL=C

report() {
  local file=$1
  # TODO: print the count, the first name and the last name
}

register=$(mktemp)
cat > "$register"
report "$register"
rm -f "$register"
