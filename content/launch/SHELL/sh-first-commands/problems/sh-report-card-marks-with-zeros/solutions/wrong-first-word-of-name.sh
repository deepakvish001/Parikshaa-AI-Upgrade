#!/bin/bash
export LC_ALL=C

read -r n
sum=0
for ((i = 0; i < n; i++)); do
  read -r a b c name rest
  total=$((10#$a + 10#$b + 10#$c))
  sum=$((sum + total))
  printf '%s: total %d, average %d.%d\n' "$name" "$total" "$((total / 3))" "$((total * 10 / 3 % 10))"
done
echo "Class total: $sum"
