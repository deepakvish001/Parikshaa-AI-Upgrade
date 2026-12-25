#!/bin/bash
print_tape() {
  tac | fold -w "$1" | nl -ba -w1 -s:
}

export LC_ALL=C
read -r n w
head -n "$n" | print_tape "$w"
