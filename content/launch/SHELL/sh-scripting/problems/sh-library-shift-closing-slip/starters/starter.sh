#!/bin/bash
export LC_ALL=C

declare -A stock

apply() {
    [[ -n ${stock[$2]+x} ]] || return 4
    if [[ $1 == take ]]; then
        ((stock[$2] > 0)) || return 3
        stock[$2]=$((stock[$2] - 1))
    else
        stock[$2]=$((stock[$2] + 1))
    fi
}

run_shift() {
    : # TODO: do the actions of "${ops[@]}" and print the slip however the shift ends
}

read -r t
for ((shift_no = 1; shift_no <= t; shift_no++)); do
    read -r b m
    stock=()
    for ((i = 0; i < b; i++)); do
        read -r code copies
        stock[$code]=$copies
    done
    ops=()
    for ((i = 0; i < m; i++)); do
        read -r line
        ops+=("$line")
    done
    (run_shift)
    echo "exit=$?"
done
