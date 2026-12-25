#!/bin/bash
export LC_ALL=C

clean_report() {
    sed -e '/^BEGIN DRAFT$/,/^END DRAFT$/d' -e "$1,$2d"
}

read -r a b
clean_report "$a" "$b"
