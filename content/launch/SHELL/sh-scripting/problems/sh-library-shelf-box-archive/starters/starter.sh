#!/bin/bash
export LC_ALL=C
shopt -s nullglob

do_put() {
    : # TODO: $1 shelf, $2 name, $3 text
}

do_pack() {
    : # TODO: $1 shelf, $2 box
}

do_open() {
    : # TODO: $1 box
}

do_list() {
    : # TODO: $1 box
}

do_show() {
    : # TODO: $1 shelf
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
