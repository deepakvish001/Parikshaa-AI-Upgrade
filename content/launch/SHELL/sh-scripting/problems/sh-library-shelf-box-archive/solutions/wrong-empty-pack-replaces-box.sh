#!/bin/bash
export LC_ALL=C
shopt -s nullglob

do_put() {
    mkdir -p "shelves/$1"
    printf '%s\n' "$3" > "shelves/$1/$2.txt"
}

do_pack() {
    local files=("shelves/$1"/*.txt)
    if ((${#files[@]} == 0)); then
        tar -czf "boxes/$2.tar.gz" -T /dev/null
        echo "pack $2: nothing"
        return
    fi
    tar -C shelves -czf "boxes/$2.tar.gz" "${files[@]#shelves/}"
    rm "${files[@]}"
    echo "pack $2: ${#files[@]}"
}

do_open() {
    if [[ ! -f boxes/$1.tar.gz ]]; then
        echo "open $1: missing"
        return
    fi
    local member back=0
    while IFS= read -r member; do
        if [[ ! -e shelves/$member ]]; then back=$((back + 1)); fi
    done < <(tar -tzf "boxes/$1.tar.gz")
    tar -C shelves -xzf "boxes/$1.tar.gz" --skip-old-files
    echo "open $1: $back"
}

do_list() {
    if [[ ! -f boxes/$1.tar.gz ]]; then
        echo "list $1: missing"
        return
    fi
    local member out="list $1:"
    while IFS= read -r member; do
        out+=" ${member%.txt}"
    done < <(tar -tzf "boxes/$1.tar.gz" | sort)
    echo "$out"
}

do_show() {
    local files=("shelves/$1"/*.txt) file name text
    if ((${#files[@]} == 0)); then
        echo "show $1: empty"
        return
    fi
    for file in "${files[@]}"; do
        name=${file##*/}
        IFS= read -r text < "$file"
        echo "${name%.txt}: $text"
    done
}

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work" || exit 1
mkdir shelves boxes
read -r q
for ((i = 0; i < q; i++)); do
    read -r cmd a b rest
    case $cmd in
        put) do_put "$a" "$b" "$rest" ;;
        pack) do_pack "$a" "$b" ;;
        open) do_open "$a" ;;
        list) do_list "$a" ;;
        show) do_show "$a" ;;
    esac
done
