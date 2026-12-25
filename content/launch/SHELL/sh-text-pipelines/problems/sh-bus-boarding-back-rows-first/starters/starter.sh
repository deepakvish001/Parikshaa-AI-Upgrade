#!/bin/bash
export LC_ALL=C

boarding_order() {
:
}

read -r n
echo "Boarding"
head -n "$n" | boarding_order
echo "Doors closed"
