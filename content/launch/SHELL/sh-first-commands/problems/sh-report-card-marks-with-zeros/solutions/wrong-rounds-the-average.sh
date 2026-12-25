#!/bin/bash
export LC_ALL=C

read -r n
sum=0
for ((i = 0; i < n; i++)); do
  read -r a b c name
  total=$((10#$a + 10#$b + 10#$c))
  sum=$((sum + total))
  printf '%s: total %d, average %d.%d\n' "$name" "$total" "$(((total * 10 + 1) / 3 / 10))" "$(((total * 10 + 1) / 3 % 10))"
done
echo "Class total: $sum"
