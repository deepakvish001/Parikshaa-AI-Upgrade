#!/bin/bash
export LC_ALL=C

parade() {
  sort -s -t: -k1,1 -k3,3nr |
    nl -ba -w1 -s:
}

read -r n
parade
