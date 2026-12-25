#!/bin/bash
export LC_ALL=C

report() {
  local file=$1
  wc -l < "$file"
  head -n 1 "$file" | tr -s ' ' | tr 'a-z' 'A-Z'
  tail -n +2 "$file" | tr -s ' ' | tr 'a-z' 'A-Z'
}

register=$(mktemp)
cat > "$register"
report "$register"
rm -f "$register"
