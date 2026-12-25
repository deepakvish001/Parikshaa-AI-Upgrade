#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > in.txt
read -r r p q < in.txt
tail -n +2 in.txt | head -n "$r" > residents.txt
tail -n "+$((r + 2))" in.txt | head -n "$p" > paid.txt
tail -n "+$((r + p + 2))" in.txt | head -n "$q" > queue.txt

resident() { grep -qxF -- "$1" residents.txt; }
paid() { grep -qxF -- "$1" paid.txt; }

serve() {
    if ! resident "$1"; then
        echo "$1: not a resident"
    elif ! paid "$1"; then
        echo "$1: pay first"
    else
        echo "$1: served"
    fi
}

plates=0
while IFS= read -r name; do
    serve "$name"
    code=$?
    echo "code: $code"
    [ "$code" -eq 0 ] && plates=$((plates + 1))
done < queue.txt
echo "plates: $plates"
