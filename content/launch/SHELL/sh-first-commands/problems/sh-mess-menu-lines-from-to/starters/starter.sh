#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > in.txt
read -r from to < in.txt
tail -n +2 in.txt > menu.txt

# TODO: print lines from..to of menu.txt, then "printed: X"
