#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > in.txt
m=$(head -n 1 in.txt)
tail -n +2 in.txt | head -n "$m" > morning.txt
tail -n "+$((m + 2))" in.txt > evening.txt

cat morning.txt evening.txt | tr -d '0-9' | tr -s ' ' | tr 'a-z' 'A-Z'
echo "shouts: $(cat morning.txt evening.txt | tr -cd '!' | wc -c)"
