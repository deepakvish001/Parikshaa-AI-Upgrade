#!/bin/bash
export LC_ALL=C

tidy() {
    : # TODO: you are inside the folder: delete, rename, remove empty folders, print
}

box=$(mktemp -d)
trap 'rm -rf "$box"' EXIT
read -r n
for ((i = 0; i < n; i++)); do
    IFS= read -r row
    path=$box/${row%%|*}
    text=${row#*|}
    mkdir -p "${path%/*}"
    if [[ -n $text ]]; then
        printf '%s\n' "$text" > "$path"
    else
        : > "$path"
    fi
done
cd "$box" || exit 1
tidy
