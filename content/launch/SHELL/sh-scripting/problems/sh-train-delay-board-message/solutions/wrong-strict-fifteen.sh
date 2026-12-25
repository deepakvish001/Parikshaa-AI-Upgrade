#!/bin/bash
train_status() {
    local d=$1
    if [ "$d" -lt 0 ]; then
        echo "EARLY"
    elif [ "$d" -eq 0 ]; then
        echo "ON TIME"
    elif [ "$d" -lt 15 ]; then
        echo "SLIGHTLY LATE"
    elif [ "$d" -lt 180 ]; then
        echo "LATE"
    else
        echo "REFUND"
    fi
}

read -r n
for ((i = 0; i < n; i++)); do
    read -r d
    train_status "$d"
done
