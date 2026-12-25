#!/bin/bash
tally() {
  uniq -c | awk '{print $2, $1}'
}

export LC_ALL=C
read -r n
head -n "$n" | tally
