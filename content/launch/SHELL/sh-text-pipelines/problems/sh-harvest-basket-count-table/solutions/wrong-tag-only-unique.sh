#!/bin/bash
export LC_ALL=C

tally() {
  sort -k2,2 -u | sort |
    cut -d' ' -f1 |
    uniq -c |
    awk '{ print $1 }' |
    sort -n |
    uniq -c |
    awk '{ print $2, $1 }' |
    sort -k2,2nr -k1,1n
}

read -r n
tally
