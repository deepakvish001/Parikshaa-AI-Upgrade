#!/bin/bash
export LC_ALL=C

last_stops() {
:
}

read -r n
echo "Newest first"
head -n "$n" | last_stops
echo "End of log"
