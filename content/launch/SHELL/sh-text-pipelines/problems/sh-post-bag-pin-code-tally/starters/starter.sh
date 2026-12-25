#!/bin/bash
tally() {
  # TODO: read the PIN codes from standard input and print "code count" lines
  :
}

export LC_ALL=C
read -r n
head -n "$n" | tally
