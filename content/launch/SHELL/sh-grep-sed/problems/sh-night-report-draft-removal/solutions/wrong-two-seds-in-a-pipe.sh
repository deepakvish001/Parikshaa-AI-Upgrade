#!/bin/bash
export LC_ALL=C

clean_report() {
    sed '/^BEGIN DRAFT$/,/^END DRAFT$/d' | sed "$1,$2d"
}

read -r a b
clean_report "$a" "$b"
