#!/bin/bash
export LC_ALL=C

card() {
    : # TODO: print folder|title|type|author|length for the path $1 and the author $2
}

read -r n
for ((i = 0; i < n; i++)); do
    IFS=';' read -r path author
    card "$path" "$author"
done
