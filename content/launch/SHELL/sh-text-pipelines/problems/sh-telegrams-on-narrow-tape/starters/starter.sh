#!/bin/bash
print_tape() {
  # TODO: $1 is the width; read the telegrams from standard input and print the tape
  :
}

export LC_ALL=C
read -r n w
head -n "$n" | print_tape "$w"
