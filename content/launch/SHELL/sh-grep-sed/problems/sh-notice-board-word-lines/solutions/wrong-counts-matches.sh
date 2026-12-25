#!/bin/bash
export LC_ALL=C
IFS= read -r word
count_notices() {
    grep -o -w -e "$1" | wc -l
}
count_notices "$word"
exit 0
