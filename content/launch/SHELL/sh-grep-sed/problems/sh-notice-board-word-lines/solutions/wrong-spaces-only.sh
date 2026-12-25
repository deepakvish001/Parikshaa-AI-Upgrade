#!/bin/bash
export LC_ALL=C
IFS= read -r word
count_notices() {
    grep -c -E -e "(^| )$1( |\$)"
}
count_notices "$word"
exit 0
