#!/bin/bash
read -r n k
count=0
total=0
while read -r h name extra; do
    if [ "$h" -ge "$k" ]; then
        echo "$name"
        count=$((count + 1))
        total=$((total + h))
    fi
done
echo "$count $total"
