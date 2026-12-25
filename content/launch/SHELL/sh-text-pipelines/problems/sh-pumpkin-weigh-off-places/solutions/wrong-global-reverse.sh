#!/bin/bash
export LC_ALL=C

winners() {
  sort -nr -k2,2 |
    awk -v k="$1" '$2 != last { place = NR; last = $2 } place > k { exit } { print place, $1, $2 }'
}

read -r n k
winners "$k"
