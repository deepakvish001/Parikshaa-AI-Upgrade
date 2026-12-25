#!/bin/bash
export LC_ALL=C

tidy() {
    find . -type f \( -iname '*.tmp' -o -empty \) -delete
    local path dir name new stem ext target k text
    while IFS= read -r -d '' path; do
        dir=${path%/*}
        name=${path##*/}
        new=${name,,}
        new=${new// /_}
        [[ $new == "$name" ]] && continue
        stem=$new
        ext=
        if [[ $new == *.* ]]; then
            stem=${new%.*}
            ext=.${new##*.}
        fi
        target=$new
        k=2
        while [[ -e $dir/$target ]]; do
            target=${stem}_$k$ext
            k=$((k + 1))
        done
        mv "$path" "$dir/$target"
    done < <(find . -type f -print0 | sort -z)
    find . -mindepth 1 -type d -empty -delete
    echo "folders $(find . -mindepth 1 -type d | wc -l)"
    while IFS= read -r path; do
        IFS= read -r text < "$path"
        printf '%s|%s\n' "${path#./}" "$text"
    done < <(find . -type f | sort)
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
