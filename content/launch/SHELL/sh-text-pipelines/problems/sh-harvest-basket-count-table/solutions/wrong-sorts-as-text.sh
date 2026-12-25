#!/bin/bash
export LC_ALL=C

tally() {
  sort -u |
    cut -d' ' -f1 |
    uniq -c |
    awk '{ print $1 }' |
    sort -n |
    uniq -c |
    awk '{ print $2, $1 }' |
    sort -k2,2r -k1,1
}

read -r n
tally
