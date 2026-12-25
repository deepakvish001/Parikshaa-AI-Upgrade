#!/bin/bash
export LC_ALL=C

winners() {
  sort -k2,2nr -k1,1 |
    awk '$2 != last { place = NR; last = $2 } { print place, $1, $2 }' |
    head -n "$1"
}

read -r n k
winners "$k"
