#!/bin/bash
export LC_ALL=C

rank_batters() {
:
}

read -r n
echo "Scorecard"
head -n "$n" | rank_batters
echo "$n batters"
