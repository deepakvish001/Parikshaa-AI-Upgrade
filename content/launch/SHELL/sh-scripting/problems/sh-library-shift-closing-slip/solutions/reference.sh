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
    set -e
    finished=0
    missed=0
    last=
    trap 'echo "shift $shift_no: done=$finished missed=$missed last=${last:-none}"' EXIT
    for entry in "${ops[@]}"; do
        op=${entry%% *}
        arg=${entry#* }
        case $op in
            close) exit "$arg" ;;
            try)
                if apply take "$arg"; then
                    finished=$((finished + 1))
                    last=$arg
                else
                    missed=$((missed + 1))
                fi
                ;;
            *)
                apply "$op" "$arg"
                finished=$((finished + 1))
                last=$arg
                ;;
        esac
    done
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
