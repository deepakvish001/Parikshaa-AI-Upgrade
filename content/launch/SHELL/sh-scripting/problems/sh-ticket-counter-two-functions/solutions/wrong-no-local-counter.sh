#!/bin/bash
export LC_ALL=C

valid_train() {
    [ ${#1} -eq 5 ] || return 1
    [ "${1:0:1}" != 0 ] || return 1
    for ((i = 0; i < 5; i++)); do
        case ${1:i:1} in
            [0-9]) ;;
            *) return 1 ;;
        esac
    done
    return 0
}

fare() {
    local km=$1
    if [ "$km" -lt 50 ]; then
        km=50
    fi
    echo $((30 + 2 * km))
}

read -r n
total=0
for ((i = 1; i <= n; i++)); do
    read -r no km
    if valid_train "$no"; then
        cost=$(fare "$km")
        total=$((total + cost))
        echo "$i $no $cost"
    else
        echo "$i $no INVALID"
    fi
done
echo "TOTAL $total"
