#!/bin/bash
print_tape() {
  fold -w "$1" | tac | nl -ba -w1 -s:
}

export LC_ALL=C
read -r n w
head -n "$n" | print_tape "$w"
