#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > in.txt
read -r from to < in.txt
tail -n +2 in.txt > menu.txt

head -n "$to" menu.txt | tail -n "$((to - from + 1))" > slice.txt
cat slice.txt
echo "printed: $(wc -l < slice.txt)"
