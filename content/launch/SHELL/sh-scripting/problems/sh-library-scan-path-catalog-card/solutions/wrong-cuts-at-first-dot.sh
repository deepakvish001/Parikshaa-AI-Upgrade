#!/bin/bash
export LC_ALL=C

card() {
    local path=$1 name folder title kind
    name=${path##*/}
    folder=-
    if [[ $path == */* ]]; then folder=${path%%/*}; fi
    title=$name
    kind=none
    if [[ $name == *.* ]]; then
        title=${name%%.*}
        kind=${name##*.}
    fi
    title=${title//_/ }
    printf '%s|%s|%s|%s|%s\n' "$folder" "$title" "$kind" "${2:-Unknown}" "${#title}"
}

read -r n
for ((i = 0; i < n; i++)); do
    IFS=';' read -r path author
    card "$path" "$author"
done
