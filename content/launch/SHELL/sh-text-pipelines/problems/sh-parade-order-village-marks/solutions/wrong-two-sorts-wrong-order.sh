#!/bin/bash
export LC_ALL=C

parade() {
  sort -s -t: -k3,3nr |
    sort -t: -k1,1 |
    nl -ba -w1 -s:
}

read -r n
parade
