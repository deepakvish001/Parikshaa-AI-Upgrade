#!/bin/bash
export LC_ALL=C

tidy_slip() {
    sed -E -e '/^ *#/d' -e 's/ +/ /g' -e 's/^ //' -e 's/ $//' -e '/^$/d' \
        -e 's/OD/once a day/g' -e 's/BD/twice a day/g'
}

tidy_slip
