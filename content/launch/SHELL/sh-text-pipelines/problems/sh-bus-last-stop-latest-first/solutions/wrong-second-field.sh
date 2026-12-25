#!/bin/bash
export LC_ALL=C

last_stops() {
    tac | cut -d- -f2
}

read -r n
echo "Newest first"
head -n "$n" | last_stops
echo "End of log"
