#!/bin/bash
export LC_ALL=C

winners() {
  sort -k2,2nr -k1,1 |
    awk -v k="$1" '$2 != last { place = NR; last = $2 } place > k { exit } { print place, $1, $2 }'
}

read -r n k
winners "$k"
