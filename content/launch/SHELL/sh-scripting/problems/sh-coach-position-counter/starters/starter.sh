#!/bin/bash
export LC_ALL=C
count_rake() {
# TODO: the coach codes are "$@"
echo "AC=0 SLEEPER=0 GENERAL=0 OTHER=0"
}

read -r t
for ((k = 0; k < t; k++)); do
    read -r -a codes
    count_rake "${codes[@]}"
done
