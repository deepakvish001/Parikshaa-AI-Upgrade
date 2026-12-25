#!/bin/bash
export LC_ALL=C
count_rake() {
    local code
    : "${ac:=0}" "${sleeper:=0}" "${general:=0}" "${other:=0}"
    for code in "$@"; do
        case $code in
            [ABH][0-9] | [ABH][0-9][0-9]) ac=$((ac + 1)) ;;
            S[0-9] | S[0-9][0-9]) sleeper=$((sleeper + 1)) ;;
            GEN | UR) general=$((general + 1)) ;;
            *) other=$((other + 1)) ;;
        esac
    done
    echo "AC=$ac SLEEPER=$sleeper GENERAL=$general OTHER=$other"
}

read -r t
for ((k = 0; k < t; k++)); do
    read -r -a codes
    count_rake "${codes[@]}"
done
