#!/bin/bash
export LC_ALL=C

# TODO: your arrays, handle and report
handle() {
    :
}
report() {
    :
}

read -r q
for ((i = 0; i < q; i++)); do
    IFS=, read -r -a fields
    handle "${fields[@]}"
done
report
