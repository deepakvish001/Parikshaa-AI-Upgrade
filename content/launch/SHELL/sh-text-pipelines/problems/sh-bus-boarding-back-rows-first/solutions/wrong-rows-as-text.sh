#!/bin/bash
export LC_ALL=C

boarding_order() {
    sort -s -k2,2r | nl -w1 -s' '
}

read -r n
echo "Boarding"
head -n "$n" | boarding_order
echo "Doors closed"
