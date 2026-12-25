#!/bin/bash
export LC_ALL=C

tidy_slip() {
    sed -E -e '/^ *#/d' -e '/^$/d' -e 's/ +/ /g' -e 's/^ //' -e 's/ $//' \
        -e 's/\bOD\b/once a day/g' -e 's/\bBD\b/twice a day/g'
}

tidy_slip
