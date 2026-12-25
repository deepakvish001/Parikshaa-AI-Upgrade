#!/bin/bash
export LC_ALL=C

# TODO: write the functions valid_train and fare
valid_train() {
    return 1
}
fare() {
    echo 0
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
