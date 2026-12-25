#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > notice.txt

title=$(head -n 1 notice.txt)
sign=$(tail -n 1 notice.txt)
echo "title: [$title]"
echo "sign: [$sign]"
echo "title length: $(echo "$title" | wc -c)"
echo "lines: $(wc -l < notice.txt)"
