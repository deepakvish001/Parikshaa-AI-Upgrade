#!/bin/bash
print_tape() {
  tac | nl -ba -w1 -s: | fold -w "$1"
}

export LC_ALL=C
read -r n w
head -n "$n" | print_tape "$w"
