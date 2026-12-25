#!/bin/bash
export LC_ALL=C
IFS= read -r word
count_notices() {
    grep -c -i -w -e "$1"
}
count_notices "$word"
exit 0
