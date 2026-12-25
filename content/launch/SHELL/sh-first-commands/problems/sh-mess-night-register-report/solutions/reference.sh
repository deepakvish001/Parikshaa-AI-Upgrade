#!/bin/bash
export LC_ALL=C
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
sed -e '$a\' > in.txt
mkdir books
exec 3< in.txt
read -r f rate <&3
for ((i = 0; i < f; i++)); do
    IFS= read -r file <&3
    read -r k <&3
    for ((j = 0; j < k; j++)); do
        IFS= read -r row <&3
        printf '%s\n' "$row"
    done > "books/$file"
done
read -r q <&3
: > asked.txt
for ((i = 0; i < q; i++)); do
    IFS= read -r file <&3
    printf '%s\n' "$file" >> asked.txt
done
cd books || exit 1

report() {
    [ -f "$1" ] || { echo "$1: missing"; return 2; }
    local title plates first last
    title=$(head -n 1 "$1" | tr 'a-z' 'A-Z')
    plates=$(($(wc -l < "$1") - 1))
    [ "$plates" -gt 0 ] || { echo "$title: no plates"; return 1; }
    first=$(head -n 2 "$1" | tail -n 1)
    last=$(tail -n 1 "$1")
    echo "$title: $plates plates, Rs $((plates * $2)), first $first, last $last"
}

tally=(0 0 0)
while IFS= read -r file; do
    report "$file" "$rate"
    code=$?
    tally[code]=$((tally[code] + 1))
done < ../asked.txt
echo "ok: ${tally[0]}, empty: ${tally[1]}, missing: ${tally[2]}"
